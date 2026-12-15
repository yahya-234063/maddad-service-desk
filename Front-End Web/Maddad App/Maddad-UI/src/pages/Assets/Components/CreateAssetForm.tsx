// ══════════════════════════════════════════════════════════
//  Imports
// ══════════════════════════════════════════════════════════
import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import QueuePlayNextIcon from '@mui/icons-material/QueuePlayNext';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SaveIcon from '@mui/icons-material/Save';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Status } from '../Types/Types';
import { CreateAsset } from '../AssetSlice';
import { UpdateAsset } from '../AssetSlice';
import { useAppDispatch, useAppSelector } from '../../../app/hook';
import type { FilterOption } from '../Types/Types';
import type { AssetDto, CreateAssetDto } from '../Types/assetDtos';
import { useEffect } from 'react';
import LoadingDialog from '../../../features/modules/LoadingDialog';
// ══════════════════════════════════════════════════════════
//  Types
// ══════════════════════════════════════════════════════════
interface AssetFormModalProps {
  open: boolean;
  mode?: 'add' | 'edit';
  onClose: () => void;
  locations: FilterOption[];
  categories: FilterOption[];
  assetTag?: string;
  selectedAsset?: AssetDto | null;
}

type FormErrors = {
  serialNo?: string;
  assetTypeId?: string;
  purchaseDate?: string;
  warrantyExpiration?: string;
  LocationID?: string;
  assetStatusId?: string;
  model?: string;
};

// ══════════════════════════════════════════════════════════
//  Constants
// ══════════════════════════════════════════════════════════
const getEmptyForm = (): CreateAssetDto => ({
  assetTag: null,
  serialNo: '',
  assetTypeId: 0,
  assetStatusId: Status.Available,
  purchaseDate: new Date().toISOString().split('T')[0],
  warrantyExpiration: null,
  LocationID: null,
  model: '',
});

const fieldStyle = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 2,
    backgroundColor: 'action.hover',
    '& fieldset': { borderColor: 'divider' },
  },
};

// ══════════════════════════════════════════════════════════
//  Component
// ══════════════════════════════════════════════════════════
export default function AssetFormModal({
  open,
  mode = 'add',
  onClose,
  locations,
  categories,
  assetTag,
  selectedAsset,
}: AssetFormModalProps) {
  const dispatch = useAppDispatch();
  const isEdit = mode === 'edit';

  // ══════════════════════════════════════════════════════════
  //  State
  // ══════════════════════════════════════════════════════════
  const [values, setValue] = useState<CreateAssetDto>(getEmptyForm());
  const [error, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const isLoading = useAppSelector((s) => s.asset.isLoading); // اسم المفتاح كما سجلته في store.ts

  // ══════════════════════════════════════════════════════════
  //  Handlers
  // ══════════════════════════════════════════════════════════
  const resetForm = () => {
    setValue(getEmptyForm());
    setErrors({});
    setServerError(null);
  };

  const Validate = (): boolean => {
    const errors: FormErrors = {};

    if (!values.serialNo.trim()) errors.serialNo = 'الرقم التسلسلي مطلوب';
    if (!values.LocationID) errors.LocationID = 'يرجى اختيار الموقع';
    if (!values.assetTypeId) errors.assetTypeId = 'يرجى اختيار الفئة';
    if (!values.model.trim()) errors.model = 'الطراز مطلوب';
    if (!values.assetStatusId) errors.assetStatusId = 'الحالة مطلوبة';

    setErrors(errors);
    const hasErrors = Object.keys(errors).length > 0;
    return !hasErrors;
  };

  async function onSave() {
    if (!Validate()) return;

    if (isEdit && !selectedAsset) {
      setServerError('لم يتم اختيار الأصل المطلوب تعديله');
      setSaving(true);
      setServerError(null);
      return;
    }
    try {
      if (isEdit) {
        await dispatch(
          UpdateAsset({
            id: selectedAsset!.assetId,
            data: {
              assetStatusId: values.assetStatusId,
              // assetTag: values.assetTag,
              purchaseDate: values.purchaseDate,
              warrantyExpiration: values.warrantyExpiration,

              assetTypeId: values.assetTypeId,
              LocationID: values.LocationID,
              serialNo: values.serialNo,
              model: values.model,
              assetTag: selectedAsset?.assetTag ?? null,
            },
          }),
        ).unwrap();
        onClose();
      } else {
        await dispatch(CreateAsset(values)).unwrap();
        onClose();
      }
    } catch (err) {
      setServerError(typeof err === 'string' ? err : 'حدث خطأ غير متوقع');
    } finally {
      setSaving(false);
    }
  }
  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue({
      ...getEmptyForm(), //  start from the old form
      serialNo: isEdit && selectedAsset ? selectedAsset.serialNumber : '',
      assetTypeId: isEdit && selectedAsset ? selectedAsset.assetTypeId : 0,
      LocationID: isEdit && selectedAsset ? selectedAsset.locationID : null,
      assetStatusId: isEdit && selectedAsset ? selectedAsset.assetStatusId : Status.Available,

      model: isEdit && selectedAsset ? selectedAsset.model : '',
      warrantyExpiration:
        isEdit && selectedAsset && selectedAsset.warrantyExpirationDate
          ? selectedAsset.warrantyExpirationDate.split('T')[0]
          : null,

      purchaseDate:
        isEdit && selectedAsset && selectedAsset.purchaseDate ? selectedAsset.purchaseDate.split('T')[0] : '',
    });
  }, [open, isEdit, selectedAsset]);
  // ══════════════════════════════════════════════════════════
  //  Render
  // ══════════════════════════════════════════════════════════
  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        dir="rtl"
        fullWidth
        maxWidth="sm"
        slotProps={{ transition: { onExited: resetForm } }}
        sx={(theme) => ({
          '& .MuiBackdrop-root': {
            backgroundColor: 'rgba(15, 23, 42, 0.35)',
            backdropFilter: 'blur(6px)',
          },
          '& .MuiDialog-paper': {
            borderRadius: 4,
            backgroundImage: 'none',
            backgroundColor: 'rgba(255, 255, 255, 0.72)',
            backdropFilter: 'blur(20px) saturate(160%)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            boxShadow: '0 24px 64px rgba(15, 23, 42, 0.18)',
            ...theme.applyStyles('dark', {
              backgroundColor: 'rgba(24, 28, 36, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6)',
            }),
          },
          ...theme.applyStyles('dark', {
            '& input[type="date"]': { colorScheme: 'dark' },
          }),
        })}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pt: 3 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'userActions.edit.bg',
              color: 'userActions.edit.color',
            }}
          >
            {mode === 'add' ? <QueuePlayNextIcon /> : <EditOutlinedIcon />}
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary', lineHeight: 1.3 }}>
              {mode === 'add' ? 'إضافة جهاز جديد' : 'تعديل الجهاز'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              الحقول المميزة بنجمة مطلوبة
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            disabled={saving}
            size="small"
            aria-label="إغلاق"
            sx={{ color: 'text.secondary' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              mt: 1,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 2.5,
            }}
          >
            <TextField
              select
              required
              label="الموقع"
              size="small"
              helperText={error.LocationID}
              value={values.LocationID}
              error={!!error.LocationID}
              onChange={(e) => {
                setValue({ ...values, LocationID: Number(e.target.value) });
                setErrors({ ...error, LocationID: undefined });
              }}
              sx={fieldStyle}
            >
              <MenuItem value={0} disabled>
                اختر الموقع
              </MenuItem>
              {locations.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              required
              label="الحالة"
              size="small"
              helperText={error.assetStatusId}
              value={values.assetStatusId}
              error={!!error.assetStatusId}
              onChange={(e) => {
                setValue({ ...values, assetStatusId: e.target.value as Status });
                setErrors({ ...error, assetStatusId: undefined });
              }}
              sx={fieldStyle}
              style={{ display: isEdit ? 'flex' : 'none' }}
              disabled={isEdit && selectedAsset?.assetStatusId === Status.InUse} // 👈 قفلنا المربع
            >
              <MenuItem value={Status.Available}>متاح</MenuItem>
              <MenuItem value={Status.InMaintenance}>في الصيانة</MenuItem>
              <MenuItem value={Status.InUse} disabled>
                مسند (من خلال شاشة الإسناد)
              </MenuItem>
              <MenuItem value={Status.Retired}>ايقاف</MenuItem>
            </TextField>
            <TextField
              select
              required
              label="الفئة"
              size="small"
              helperText={error.assetTypeId}
              value={values.assetTypeId}
              error={!!error.assetTypeId}
              onChange={(e) => {
                setValue({ ...values, assetTypeId: Number(e.target.value) });
                setErrors({ ...error, assetTypeId: undefined });
              }}
              sx={fieldStyle}
            >
              <MenuItem value={0} disabled>
                اختر الفئة
              </MenuItem>
              {categories.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              required
              label="الرقم التسلسلي"
              size="small"
              value={values.serialNo}
              helperText={error.serialNo}
              error={!!error.serialNo}
              onChange={(e) => {
                setValue({ ...values, serialNo: e.target.value });
                setErrors({ ...error, serialNo: undefined });
              }}
              slotProps={{ htmlInput: { dir: 'ltr', style: { textAlign: 'right' } } }}
              sx={fieldStyle}
            />

            <TextField
              required
              label="الطراز"
              size="small"
              value={values.model}
              error={!!error.model}
              helperText={error.model}
              onChange={(e) => {
                setValue({ ...values, model: e.target.value });
                setErrors({ ...error, model: undefined });
              }}
              slotProps={{ htmlInput: { dir: 'ltr', style: { textAlign: 'right' } } }}
              sx={fieldStyle}
            />

            <TextField
              type="date"
              label="تاريخ الشراء"
              size="small"
              value={values.purchaseDate}
              onChange={(e) => setValue({ ...values, purchaseDate: e.target.value })}
              slotProps={{ inputLabel: { shrink: true } }}
              sx={fieldStyle}
            />

            <TextField
              type="date"
              label="تاريخ انتهاء الكفالة"
              size="small"
              value={values.warrantyExpiration ?? ''}
              onChange={(e) => setValue({ ...values, warrantyExpiration: e.target.value || null })}
              helperText="لا يسبق تاريخ الشراء"
              slotProps={{ inputLabel: { shrink: true } }}
              sx={fieldStyle}
            />

            <Box
              sx={{
                gridColumn: '1 / -1',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 1.5,
                py: 1,
                borderRadius: 2,
                bgcolor: 'statCards.blue.bg',
                color: 'statCards.blue.text',
              }}
            >
              <InfoOutlinedIcon fontSize="small" />
              <Typography variant="body2">
                {mode === 'add' ? 'رقم الأصل يُولَّد تلقائيًا بعد الحفظ' : `رقم الأصل: ${assetTag ?? '-'}`}
              </Typography>
            </Box>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3, pt: 1, gap: 1.5 }}>
          <Button
            variant="contained"
            disableElevation
            disabled={saving}
            startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <SaveIcon />}
            onClick={onSave}
            sx={{ borderRadius: 2, px: 3, py: 1, fontWeight: 'bold' }}
          >
            {mode === 'add' ? 'حفظ الجهاز' : 'حفظ التعديلات'}
          </Button>

          <Button
            variant="outlined"
            onClick={onClose}
            disabled={saving}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              fontWeight: 'bold',
              color: 'text.primary',
              borderColor: 'divider',
              '&:hover': { borderColor: 'text.secondary', bgcolor: 'action.hover' },
            }}
          >
            إلغاء
          </Button>
        </DialogActions>
        {isEdit && selectedAsset?.assetStatusId === Status.InUse && (
          <Alert severity="info" sx={{ py: 0.5, borderRadius: 2 }}>
            هذا الجهاز مسند حالياً. لتغيير حالته، يرجى إلغاء الإسناد أولاً من شاشة "إدارة الإسناد".
          </Alert>
        )}
      </Dialog>

      <Snackbar
        open={Boolean(serverError)}
        autoHideDuration={6000}
        onClose={() => setServerError(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="error" variant="filled" dir="rtl" onClose={() => setServerError(null)}>
          {serverError}
        </Alert>
      </Snackbar>
      <LoadingDialog isLoading={isLoading} />
    </>
  );
}
