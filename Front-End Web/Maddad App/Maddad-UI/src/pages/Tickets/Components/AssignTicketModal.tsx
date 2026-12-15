// ---------------------------------------------------------------------------
// Imports
// ---------------------------------------------------------------------------
import { useState, type ReactNode } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  ButtonBase,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AssignmentIndOutlinedIcon from '@mui/icons-material/AssignmentIndOutlined';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import LaptopMacOutlinedIcon from '@mui/icons-material/LaptopMacOutlined';
import TagRoundedIcon from '@mui/icons-material/TagRounded';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import LocalFireDepartmentOutlinedIcon from '@mui/icons-material/LocalFireDepartmentOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import DevicesOutlinedIcon from '@mui/icons-material/DevicesOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { AddPhotoAlternateOutlined } from '@mui/icons-material';
import { ticketPriorities } from '../constants/constants';
import type { TicketDto } from '../Types/TicketDtos';
import type { FilterOption } from '../Types/Types';
import { useAppDispatch } from '../../../app/hook';
import { AssignTicket } from '../TicketSlice';
import { GetTicket } from '../TicketSlice';
// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

// The ticket we are assigning.

// interface Technician {
//   id: number;
//   name: string;
//   avatarUrl?: string;
// }

// Props: only what the page knows. Everything else is inside the modal.
interface AssignTicketModalProps {
  open: boolean;
  ticket: TicketDto | null;
  technicians?: FilterOption[];
  onClose: () => void;
}

// ---------------------------------------------------------------------------
// A small row used in the two details cards: icon + label on one side, value on the other
// ---------------------------------------------------------------------------
function DetailRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
        {icon}
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {label}
        </Typography>
      </Box>
      <Box sx={{ color: 'text.primary', fontWeight: 'bold', fontSize: 14 }}>{children}</Box>
    </Box>
  );
}

// The card that holds each part of the modal
const cardStyle = {
  p: 2,
  borderRadius: 3,
  bgcolor: 'action.hover',
  border: '1px solid',
  borderColor: 'divider',
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function AssignTicketModal({
  open,
  ticket,
  onClose,
  technicians = [],
}: AssignTicketModalProps) {
  // -------------------------------------------------------------------------
  // YOUR LOGIC GOES HERE
  // Now these are fixed values only so the UI can be seen. Replace each one.
  // -------------------------------------------------------------------------

  const [selectedTechnicianId, setSelectedTechninianId] = useState<number | null>(null);
  const [nameFiltring, setNameFiltring] = useState<string>('');
  // const search: FilterOption = technicians.find((t) => t.label == nameFiltring || null);
  const query = nameFiltring.trim().toLowerCase();

  const filteredTechnicians = query
    ? technicians.filter((tech) => tech.label.toLowerCase().includes(query))
    : technicians;
  const technicianError: string | undefined = undefined;

  const isLoading = false;

  const serverError: string | null = null;

  const priority = ticketPriorities.find((item) => item.id === ticket?.priorityId);
  const dispatch = useAppDispatch();
  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  const handleAssignTicket = async () => {
    if (selectedTechnicianId === 0) {
      // اعرض إيرور "يرجى اختيار فني"
      return;
    }
    if (!selectedTechnicianId) {
      // اعرض إيرور "يرجى اختيار فني"
      return;
    }
    try {
      // 2. نبعت الطلب للـ Redux (الـ Thunk اللي عملناه)
      await dispatch(
        AssignTicket({
          ticketId: ticket!.ticketId,
          technicianId: selectedTechnicianId,
        }),
      ).unwrap(); // unwrap عشان لو فشل يدخل على الـ catch

      // 3. لو نجح، نعمل Refetch عشان الجدول يتحدث
      await dispatch(GetTicket({ page: 1, pageSize: 10 /* ...الفلاتر */ })).unwrap();

      // 4. نقفل المودال
      onClose();
    } catch (error) {
      // هنا بنمسك رسالة الخطأ اللي جاية من الباك إند (زي: التذكرة ليست مفتوحة)
      // ممكن تعرضها في Snackbar
      console.error(error);
    }
  };
  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        dir="rtl"
        fullWidth
        maxWidth="md"
        // TODO: reset the selection, the search and the errors here (called after the dialog closes)
        slotProps={{ transition: { onExited: () => {} } }}
        // Glass style (same as the other dialogs). theme.applyStyles('dark', ...) applies only in dark mode.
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
        })}
      >
        {/* ---------- Header: icon + title + close ---------- */}
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pt: 3 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'userActions.edit.bg',
              color: 'userActions.edit.color',
            }}
          >
            <AssignmentIndOutlinedIcon />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary', lineHeight: 1.3 }}>
              إسناد تذكرة
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              قم بتعيين هذه التذكرة إلى فني مختص
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            disabled={isLoading}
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
              gap: 2.5,
              gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' },
            }}
          >
            {/* ================= Right column: choose the technician ================= */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary' }}>
                  <GroupsRoundedIcon sx={{ color: 'userActions.edit.color' }} />
                  <Typography sx={{ fontWeight: 'bold' }}>اختر الفني المناسب</Typography>
                </Box>

                {/* Search */}
                <TextField
                  size="small"
                  placeholder="ابحث عن فني ..."
                  value={nameFiltring}
                  onChange={(e) => {
                    setNameFiltring(e.target.value);
                    technicians.filter((t) => t.label == nameFiltring || null);
                  }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />

                {/* The list */}
                <Box
                  sx={{ display: 'flex', flexDirection: 'column', gap: 1, maxHeight: 260, overflowY: 'auto' }}
                >
                  {filteredTechnicians.map((technician) => {
                    const technicianId = Number(technician.value);
                    const isSelected = selectedTechnicianId !== null && technicianId === selectedTechnicianId;

                    return (
                      <ButtonBase
                        key={technician.value}
                        type="button"
                        onClick={() => {
                          setSelectedTechninianId(technician.value);
                        }}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          p: 1,
                          width: '100%',
                          textAlign: 'start',
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: isSelected ? 'userActions.edit.color' : 'divider',
                          bgcolor: isSelected ? 'userActions.edit.bg' : 'transparent',
                          '&:hover': { bgcolor: isSelected ? 'userActions.edit.bg' : 'action.hover' },
                        }}
                      >
                        <Avatar
                          // src={technician.avatarUrl}
                          sx={{
                            width: 40,
                            height: 40,
                            bgcolor: 'userActions.edit.color',
                            color: 'background.paper',
                          }}
                        >
                          {technician.label.charAt(0)}
                        </Avatar>

                        <Typography sx={{ flex: 1, fontWeight: 'bold', color: 'text.primary' }}>
                          {technician.label}
                        </Typography>

                        {isSelected && <CheckCircleRoundedIcon sx={{ color: 'userActions.edit.color' }} />}
                      </ButtonBase>
                    );
                  })}
                </Box>

                {technicianError && (
                  <Typography variant="caption" sx={{ color: 'error.main' }}>
                    {technicianError}
                  </Typography>
                )}
              </Box>

              {/* The note */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 1.5,
                  py: 1.25,
                  borderRadius: 2,
                  bgcolor: 'statCards.blue.bg',
                  color: 'statCards.blue.text',
                }}
              >
                <InfoOutlinedIcon fontSize="small" />
                <Typography variant="body2">سيتم تسجيل تاريخ الإسناد تلقائيًا في النظام</Typography>
              </Box>
            </Box>

            {/* ================= Left column: the ticket + its asset ================= */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {/* The ticket */}
              <Box sx={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary' }}>
                  <ConfirmationNumberOutlinedIcon sx={{ color: 'userActions.edit.color' }} />
                  <Typography sx={{ fontWeight: 'bold' }}>تفاصيل التذكرة</Typography>
                </Box>

                <DetailRow icon={<TagRoundedIcon fontSize="small" />} label="رقم التذكرة">
                  <Chip
                    label={ticket?.ticketNumber}
                    size="small"
                    sx={{ fontWeight: 'bold', bgcolor: 'statCards.blue.bg', color: 'statCards.blue.text' }}
                  />
                </DetailRow>
                <DetailRow icon={<DescriptionOutlinedIcon fontSize="small" />} label="الموضوع">
                  {ticket?.title}
                </DetailRow>
                <DetailRow icon={<PersonOutlineRoundedIcon fontSize="small" />} label="الموظف">
                  {ticket?.employeeName}
                </DetailRow>
                <DetailRow icon={<LocalFireDepartmentOutlinedIcon fontSize="small" />} label="الأولوية">
                  {priority && (
                    <Chip
                      label={priority.label}
                      size="small"
                      sx={{ fontWeight: 'bold', bgcolor: priority.bg, color: priority.color }}
                    />
                  )}
                </DetailRow>
                <DetailRow icon={<CalendarMonthOutlinedIcon fontSize="small" />} label="تاريخ الإنشاء">
                  {ticket?.createdAt.slice(0, 10)}
                </DetailRow>
              </Box>

              {/* The linked asset */}
              <Box sx={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary' }}>
                  <LaptopMacOutlinedIcon sx={{ color: 'userActions.edit.color' }} />
                  <Typography sx={{ fontWeight: 'bold' }}>الجهاز المرتبط بالتذكرة</Typography>
                </Box>

                {ticket?.assetTypeName ? (
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    {/* 1. صندوق الصورة (على اليمين) */}
                    <Box
                      sx={{
                        width: 90,
                        height: 90,
                        flexShrink: 0,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        // خلفية خفيفة جداً في الـ Light Mode، وشفافة في الـ Dark Mode
                        bgcolor: (theme) => (theme.palette.mode === 'light' ? 'action.hover' : 'transparent'),
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      {ticket.assetImageUri ? (
                        <Box
                          component="img"
                          src={`${import.meta.env.VITE_API_URL || ''}${ticket.assetImageUri}`}
                          alt={ticket.assetTypeName}
                          sx={(theme) => ({
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            // نطبق الـ Blend Mode بس لو كنا في الـ Dark Mode
                            ...(theme.palette.mode === 'dark' && { mixBlendMode: 'lighten' }),
                            filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.1))',
                          })}
                        />
                      ) : (
                        <AddPhotoAlternateOutlined sx={{ fontSize: 36, color: 'text.secondary' }} />
                      )}
                    </Box>

                    {/* 2. بيانات الجهاز (على الشمال) */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
                      <DetailRow icon={<DevicesOutlinedIcon fontSize="small" />} label="النوع">
                        {ticket.assetTypeName}
                      </DetailRow>
                      <DetailRow icon={<SettingsOutlinedIcon fontSize="small" />} label="الموديل">
                        {ticket.assetModel || '-'}
                      </DetailRow>
                      <DetailRow icon={<QrCode2RoundedIcon fontSize="small" />} label="الرقم التسلسلي">
                        {ticket.assetSerialNo || '-'}
                      </DetailRow>
                      <DetailRow icon={<PlaceOutlinedIcon fontSize="small" />} label="الموقع">
                        {ticket.assetLocation || '-'}
                      </DetailRow>
                    </Box>
                  </Box>
                ) : (
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    لا يوجد جهاز مرتبط بهذه التذكرة
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>
        </DialogContent>

        {/* ---------- Buttons ---------- */}
        <DialogActions sx={{ px: 3, pb: 3, pt: 1, justifyContent: 'space-between', gap: 1.5 }}>
          <Button
            variant="contained"
            disableElevation
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : <CheckRoundedIcon />}
            onClick={() => {
              handleAssignTicket();
            }} // TODO: your logic (validate, dispatch, unwrap, then onClose)
            sx={{ borderRadius: 2, px: 4, py: 1.1, fontWeight: 'bold' }}
          >
            تأكيد الإسناد
          </Button>

          <Button
            variant="outlined"
            onClick={onClose}
            disabled={isLoading}
            startIcon={<CloseIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.1,
              fontWeight: 'bold',
              color: 'text.primary',
              borderColor: 'divider',
              '&:hover': { borderColor: 'text.secondary', bgcolor: 'action.hover' },
            }}
          >
            إلغاء
          </Button>
        </DialogActions>
      </Dialog>

      {/* The error from the backend. OUTSIDE the Dialog because the dialog has backdrop-filter. */}
      <Snackbar
        open={Boolean(serverError)}
        autoHideDuration={6000}
        onClose={() => {}} // TODO: your logic (clear the error)
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="error" variant="filled" dir="rtl" onClose={() => {}}>
          {serverError}
        </Alert>
      </Snackbar>
    </>
  );
}
