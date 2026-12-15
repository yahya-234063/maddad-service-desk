// ══════════════════════════════════════════════════════════
//  Imports
// ══════════════════════════════════════════════════════════
import { useEffect, useState } from 'react';
import { Stack, Box, Button } from '@mui/material';
import { ConfirmationNumber } from '@mui/icons-material';
import QueuePlayNextIcon from '@mui/icons-material/QueuePlayNext';
import { Snackbar, Alert } from '@mui/material';
import AssetsFilters from './Components/AssetsFilters';
import AssetsTable from './Components/AssetsTable';
import StateCard from '../User/components/StateCard';
import { GetAsset } from './AssetSlice';
import { useAppSelector, useAppDispatch } from '../../app/hook';
import { api } from '../../API/axiosInstance';
import type { Status } from './Types/Types';
import type { FilterOption } from './Types/Types';
import CreateAssetForm from './Components/CreateAssetForm';
import { clearError } from './AssetSlice';
import type { AssetDto } from './Types/assetDtos';
import { useNavigate } from 'react-router-dom';
// import AssetAssignModal from './Components/AssetAssignModal';
import AssetAssignModal from '../Asset_Assignment/components/AssetAssignModal';
import ManageAssetAssignmentModal from '../Asset_Assignment/components/ManageAssetAssignmentModal';

// ══════════════════════════════════════════════════════════
//  AdminAssetsPage
//  Page: the state, the API calls and the handlers of the assets page
// ══════════════════════════════════════════════════════════
export default function AdminAssetsPage() {
  const [search, setSearch] = useState<string>('');
  const [AssetTypeId, setAssetTypeId] = useState<number>(0);
  const [AssetStatus, setAssetStatus] = useState<Status>('all');
  const [Location, setLocation] = useState<number>(0);

  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(3);

  const [locationsList, setLocationsList] = useState<FilterOption[]>([]);
  const [AssetTypeList, setAssetTypeList] = useState<FilterOption[]>([]);

  const [openCreateForm, setopenCreateForm] = useState<boolean>(false);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const navigate = useNavigate();

  const dispatch = useAppDispatch();
  const asset = useAppSelector((s) => s.asset.asset);
  const totalCount = useAppSelector((s) => s.asset.totalCount);
  const error = useAppSelector((s) => s.asset.error);
  const [selectedAsset, setSelectedAsset] = useState<AssetDto | null>(null);
  const [openAssign, setOpenAssign] = useState<boolean>(false);
  const [openAssignManagment, setOpenAssignManagment] = useState<boolean>(false);
  // ══════════════════════════════════════════════════════════
  //  Effects
  // ══════════════════════════════════════════════════════════
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const response = await api.get('/Assest/locations-dropdown');
        setLocationsList(response.data);
      } catch (error) {
        console.error('خطأ في جلب الفروع:', error);
      }
    };
    fetchLocations();

    const fetchAssetType = async () => {
      try {
        const response = await api.get('/Assest/AssetType-dropdown');
        setAssetTypeList(response.data);
      } catch (error) {
        console.error('خطأ في جلب الفروع:', error);
      }
    };
    fetchAssetType();
  }, []);

  useEffect(() => {
    dispatch(
      GetAsset({
        Page: page,
        PageSize: pageSize,
        Search: search,
        AssetTypeId: AssetTypeId === 0 ? undefined : AssetTypeId,
        AssetStatusId: AssetStatus === 'all' ? undefined : AssetStatus,
        LocationID: Location === 0 ? undefined : Location,
      }),
    );
  }, [dispatch, page, pageSize, search, AssetTypeId, AssetStatus, Location]);

  // ══════════════════════════════════════════════════════════
  //  Handlers
  // ══════════════════════════════════════════════════════════
  function updateAndReset<T>(setter: (value: T) => void, value: T): void {
    setter(value);
    setPage(1);
  }

  const handlePageChange = (val: number) => {
    setPage(val);
  };

  const handlePageSizeChange = (val: number) => {
    setPageSize(val);
  };

  // ══════════════════════════════════════════════════════════
  //  Derived Values (table footer)
  // ══════════════════════════════════════════════════════════
  const pageCount = Math.ceil(totalCount / pageSize);
  const from = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, totalCount);

  // ══════════════════════════════════════════════════════════
  //  Render
  // ══════════════════════════════════════════════════════════
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      <Snackbar
        dir="rtl"
        open={!!error}
        autoHideDuration={4000}
        onClose={() => dispatch(clearError())}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity="error"
          variant="filled"
          dir="rtl"
          onClose={() => dispatch(clearError())}
          sx={{ width: '100%', ml: 2 }}
        >
          {error}
        </Alert>
      </Snackbar>

      <Box sx={{ display: 'flex', justifyContent: 'end' }}>
        <Button
          variant="contained"
          endIcon={<QueuePlayNextIcon />}
          sx={{ mt: 4 }}
          onClick={() => {
            setMode('add');
            setSelectedAsset(null); // ← مهم: امسح الاختيار
            setopenCreateForm(true);
          }}
        >
          اضافة جهاز
        </Button>
      </Box>

      <CreateAssetForm
        open={openCreateForm}
        mode={mode}
        onClose={() => {
          setopenCreateForm(false);
        }}
        assetTag={selectedAsset?.assetTag ?? undefined}
        selectedAsset={selectedAsset}
        locations={locationsList}
        categories={AssetTypeList}
      />

      <AssetAssignModal
        open={openAssign}
        asset={selectedAsset}
        onClose={() => {
          setOpenAssign(false);
        }}
      />
      <ManageAssetAssignmentModal
        open={openAssignManagment}
        onClose={() => {
          setOpenAssignManagment(false);
        }}
        currentEmployee={selectedAsset?.assignTo}
        selectedAsset={selectedAsset}
      />

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="إجمالي التذاكر"
            value={32}
            icon={<ConfirmationNumber fontSize="inherit" />}
            colorVariant="blue"
          />
        </Box>
        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="إجمالي التذاكر"
            value={32}
            icon={<ConfirmationNumber fontSize="inherit" />}
            colorVariant="green"
          />
        </Box>
        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="إجمالي التذاكر"
            value={32}
            icon={<ConfirmationNumber fontSize="inherit" />}
            colorVariant="orange"
          />
        </Box>
        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="إجمالي التذاكر"
            value={32}
            icon={<ConfirmationNumber fontSize="inherit" />}
            colorVariant="purple"
          />
        </Box>
      </Box>

      <AssetsFilters
        status={AssetStatus}
        onStatusChange={(v) => updateAndReset(setAssetStatus, v)}
        AssetTypeId={AssetTypeId}
        AssetTypeIdChange={(v) => updateAndReset(setAssetTypeId, v)}
        search={search}
        onSearchChange={(v) => updateAndReset(setSearch, v)}
        location={Location}
        onLocationChange={(v) => updateAndReset(setLocation, v)}
        locations={locationsList}
        AssetTypes={AssetTypeList}
      />

      <AssetsTable
        assets={asset}
        onView={(row) => {
          setSelectedAsset(row);
          navigate(`/dashboard/manageAssest/${row.assetId}`);
        }}
        onEdit={(row) => {
          setSelectedAsset(row);
          setMode('edit');
          setopenCreateForm(true);
        }}
        onAssign={(row) => {
          setOpenAssign(true);
          setSelectedAsset(row);
        }}
        onManageAssignment={(row) => {
          setOpenAssignManagment(true);
          setSelectedAsset(row);
        }}
        page={page}
        pageCount={pageCount}
        from={from}
        to={to}
        total={totalCount}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        pageSize={pageSize}
      />
    </Stack>
  );
}
