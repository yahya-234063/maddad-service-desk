import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditIcon from '@mui/icons-material/Edit';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonOffOutlinedIcon from '@mui/icons-material/PersonOffOutlined';
import RestoreOutlinedIcon from '@mui/icons-material/RestoreOutlined';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { useAppDispatch, useAppSelector } from '../../app/hook';
import { GetUser, DeleteUser, ActivationUser, clearError } from '../../store/UserSlice';
import UserDetailsDialog from './components/UserDetailsDialog';
import AddUserModal from './components/AddUserModal';
import ConfirmDialog from '../../features/modules/ConfirmDialog';
import StateCard from './components/StateCard';
import { ConfirmationNumber } from '@mui/icons-material';
// ---------------------------------------------------------------
// Types
// ---------------------------------------------------------------
interface User {
  userID: number;
  userName: string;
  fullName: string;
  roleName: string;
  // role: number; // أضف هذا
  isActive: boolean;
  createdAt: string;
}

interface UsersTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDeactivate: (id: number) => void;
  onActivate: (id: number) => void;
}

interface UsersFiltersProps {
  onRoleChange: (role: number | undefined) => void;
  currentRole: number | undefined;
  currentActivation: boolean | undefined;
  onhandleActiveChange: (active: boolean | undefined) => void;
  search: string;
  setSearch: (text: string) => void;
}

// The actions that open the confirm dialog.
// To add a new one: add it here + add its texts in dialogConfig below.
type DialogAction = 'deactivate' | 'activate';

interface DialogText {
  title: string;
  message: string;
  confirmText: string;
  confirmColor: 'error' | 'primary' | 'success';
}

// ---------------------------------------------------------------
// Constants
// ---------------------------------------------------------------

// Role chip colors. The values are paths to the colors in theme.ts,
// so they change automatically between light and dark mode.
// The keys must match the role names sent by the backend (case-sensitive).
const roleStyles: Record<string, { bg: string; color: string }> = {
  Admin: { bg: 'userRole.admin.bg', color: 'userRole.admin.color' },
  Employee: { bg: 'userRole.employee.bg', color: 'userRole.employee.color' },
  Technician: { bg: 'userRole.technician.bg', color: 'userRole.technician.color' },
};

// Texts and color of the confirm dialog for each action
const dialogConfig: Record<DialogAction, DialogText> = {
  deactivate: {
    title: 'تعطيل المستخدم',
    message: 'هل أنت متأكد من تعطيل هذا المستخدم؟',
    confirmText: 'تعطيل',
    confirmColor: 'error',
  },
  activate: {
    title: 'تفعيل المستخدم',
    message: 'هل أنت متأكد من تفعيل هذا المستخدم؟',
    confirmText: 'تفعيل',
    confirmColor: 'success',
  },
};

// ---------------------------------------------------------------
// Filters row: role select, status select, search input
// ---------------------------------------------------------------
function UsersFilters({
  onRoleChange,
  currentRole,
  currentActivation,
  onhandleActiveChange,
  setSearch,
  search,
}: UsersFiltersProps) {
  return (
    <Stack direction="row" spacing={2} sx={{ width: '100%', pt: 2, pb: 0 }}>
      <TextField
        select
        size="small"
        value={currentRole || 0}
        sx={{
          flex: 1,
          minWidth: '150px',
          '& .MuiOutlinedInput-root': { borderRadius: '8px' },
        }}
        onChange={(e) => {
          const value = Number(e.target.value);
          onRoleChange(value === 0 ? undefined : value);
        }}
      >
        <MenuItem value={0}> الكل</MenuItem>
        <MenuItem value={1}> مدراء</MenuItem>
        <MenuItem value={2}> موظفون</MenuItem>
        <MenuItem value={4}>تقنيون </MenuItem>
      </TextField>

      <TextField
        select
        size="small"
        value={currentActivation === undefined ? 'all' : String(currentActivation)}
        sx={{
          flex: 1,
          minWidth: '150px',
          '& .MuiOutlinedInput-root': { borderRadius: '8px' },
        }}
        onChange={(e) => {
          const val = e.target.value;
          if (val === 'all') onhandleActiveChange(undefined);
          else onhandleActiveChange(val === 'true');
        }}
      >
        <MenuItem value="all">جميع الحالات</MenuItem>
        <MenuItem value="true">نشط</MenuItem>
        <MenuItem value="false">غير نشط</MenuItem>
      </TextField>

      <TextField
        placeholder="ابحث بالاسم أو اسم المستخدم..."
        variant="outlined"
        size="small"
        fullWidth
        sx={{ flex: 2, '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        value={search}
      />
    </Stack>
  );
}

// ---------------------------------------------------------------
// Users table
// ---------------------------------------------------------------
function UsersTable({ users, onEdit, onActivate, onDeactivate }: UsersTableProps) {
  // The user waiting for confirmation (null = dialog closed)
  const [selectedId, setSelectedId] = useState<number | null>(null);
  // Which action the confirm dialog is for (not reset on close, so the texts don't change while closing)
  const [action, setAction] = useState<DialogAction>('deactivate');
  const config = dialogConfig[action];

  // The user shown in the details dialog (not reset on close, so the dialog doesn't empty while closing)
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [openView, setOpenView] = useState(false);

  return (
    <>
      {/* dir="rtl" makes the table read from right to left */}
      <Box dir="rtl">
        <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
          <Table>
            <TableHead
              sx={{
                bgcolor: 'tableHeader.bg',
                '& .MuiTableCell-head': { color: 'tableHeader.text' },
              }}
            >
              <TableRow>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                  #
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                  الاسم الكامل
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                  اسم المستخدم
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                  الدور
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                  الحالة
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                  تاريخ الإنشاء
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                  إجراءات
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users.map((user) => (
                <TableRow key={user.userID}>
                  <TableCell align="right">{user.userID}</TableCell>
                  <TableCell align="right">{user.fullName}</TableCell>
                  <TableCell align="right">{user.userName}</TableCell>

                  {/* Role */}
                  <TableCell align="center">
                    <Chip
                      label={user.roleName}
                      size="small"
                      sx={{
                        fontWeight: 'bold',
                        bgcolor: roleStyles[user.roleName]?.bg,
                        color: roleStyles[user.roleName]?.color,
                      }}
                    />
                  </TableCell>

                  {/* Status */}
                  <TableCell align="center">
                    <Chip
                      label={user.isActive ? 'نشط' : 'غير نشط'}
                      size="small"
                      sx={{
                        fontWeight: 'bold',
                        bgcolor: user.isActive ? 'userStatus.active.bg' : 'userStatus.inactive.bg',
                        color: user.isActive
                          ? 'userStatus.active.color'
                          : 'userStatus.inactive.color',
                      }}
                    />
                  </TableCell>

                  {/* Created date (date part only) */}
                  <TableCell align="center">{user.createdAt.slice(0, 10)}</TableCell>

                  {/* Actions */}
                  <TableCell align="center">
                    {/* dir="ltr" keeps the order: view - edit - deactivate/activate from left to right */}
                    <Box dir="ltr" sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                      <IconButton
                        onClick={() => {
                          setViewUser(user);
                          setOpenView(true);
                        }}
                        sx={{
                          bgcolor: 'userActions.view.bg',
                          color: 'userActions.view.color',
                        }}
                      >
                        <VisibilityOutlinedIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        onClick={() => onEdit(user)}
                        sx={{
                          bgcolor: 'userActions.edit.bg',
                          color: 'userActions.edit.color',
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>

                      {user.isActive ? (
                        <IconButton
                          title="تعطيل المستخدم"
                          onClick={() => {
                            setAction('deactivate');
                            setSelectedId(user.userID);
                          }}
                          sx={{
                            bgcolor: 'userActions.deactivate.bg',
                            color: 'userActions.deactivate.color',
                          }}
                        >
                          <PersonOffOutlinedIcon fontSize="small" />
                        </IconButton>
                      ) : (
                        <IconButton
                          title="تفعيل المستخدم"
                          onClick={() => {
                            setAction('activate');
                            setSelectedId(user.userID);
                          }}
                          sx={{
                            bgcolor: 'userActions.activate.bg',
                            color: 'userActions.activate.color',
                          }}
                        >
                          <RestoreOutlinedIcon fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Dialogs: each one ONCE, outside the rows */}
      <ConfirmDialog
        open={selectedId !== null}
        title={config.title}
        message={config.message}
        confirmText={config.confirmText}
        confirmColor={config.confirmColor}
        onConfirm={() => {
          if (selectedId !== null) {
            if (action === 'deactivate') onDeactivate(selectedId);
            else onActivate(selectedId);
          }
          setSelectedId(null);
        }}
        onClose={() => setSelectedId(null)}
      />

      <UserDetailsDialog openView={openView} user={viewUser} onClose={() => setOpenView(false)} />
    </>
  );
}

// ---------------------------------------------------------------
// Page
// ---------------------------------------------------------------
export default function UserAdminstarter() {
  const dispatch = useAppDispatch();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(3);
  const users = useAppSelector((s) => s.user.users);
  const totalCount = useAppSelector((s) => s.user.totalCount);
  const error = useAppSelector((s) => s.user.error);
  const [Role, setByRole] = useState<number | undefined>(undefined);
  const [Active, setIsAction] = useState<boolean | undefined>(undefined);
  const [search, setSearch] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');

  // The add / edit modal (ONE modal for both)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Wait 300ms after the user stops typing before searching
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    dispatch(
      GetUser({
        page: page,
        pageSize: pageSize,
        roleId: Role,
        isActive: Active,
        search: debouncedSearch,
      }),
    );
  }, [dispatch, page, pageSize, Role, Active, debouncedSearch]);

  const handleRoleChange = (newRole: number | undefined) => {
    setByRole(newRole);
    setPage(1);
  };

  const handleActiveChange = (newActive: boolean | undefined) => {
    setIsAction(newActive);
    setPage(1);
  };

  const handleSerachChange = (newSearch: string) => {
    setSearch(newSearch);
    setPage(1);
  };

  return (
    <Box>
      {/* Error message: opens when there is an error in the store */}
      <Snackbar
        dir="rtl"
        open={!!error}
        autoHideDuration={4000}
        onClose={() => dispatch(clearError())} // إغلاق مباشر وبسيط
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity="error"
          variant="filled"
          dir="rtl"
          onClose={() => dispatch(clearError())}
          sx={{ width: '100%', ml: 2 }} // يضمن أن اللون الأحمر يملأ الشريط
        >
          {error}
        </Alert>
      </Snackbar>
      <Box sx={{ display: 'flex', justifyContent: 'end' }}>
        <Button
          variant="contained"
          endIcon={<PersonAddAlt1Icon />}
          onClick={() => {
            setModalMode('add');
            setIsModalOpen(true);
          }}
          sx={{ mt: 4, mb: 2 }}
        >
          اضافة مستخدم
        </Button>
      </Box>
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
            title="تذكرة مكتملة"
            value={18}
            icon={<ConfirmationNumber fontSize="inherit" />}
            colorVariant="green"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="تذاكر قيد المعالجة"
            value={6}
            icon={<ConfirmationNumber fontSize="inherit" />}
            colorVariant="orange"
          />
        </Box>

        <Box sx={{ flex: '1 1 200px' }}>
          <StateCard
            title="مستخدم نشط"
            value={24}
            icon={<ConfirmationNumber fontSize="inherit" />}
            colorVariant="purple"
          />
        </Box>
      </Box>

      {/* Add user button + the add/edit modal */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'end',
          alignItems: 'end',
          mr: 2,
          // mt: 4,
        }}
      >
        {/* editingUser is not reset on close, so the form doesn't empty while closing */}
        <AddUserModal
          open={isModalOpen}
          mode={modalMode}
          user={editingUser}
          onClose={() => setIsModalOpen(false)}
        />
      </Box>

      {/* Filters */}
      <UsersFilters
        currentRole={Role}
        onRoleChange={handleRoleChange}
        currentActivation={Active}
        onhandleActiveChange={handleActiveChange}
        setSearch={handleSerachChange}
        search={search}
      />

      {/* Table */}
      <Stack spacing={2} sx={{ width: '100%', pt: 2 }}>
        <UsersTable
          users={users}
          onEdit={(user) => {
            setEditingUser(user);
            setModalMode('edit');
            setIsModalOpen(true);
          }}
          onDeactivate={(UserID) => {
            dispatch(DeleteUser(UserID));
          }}
          onActivate={(userID) => {
            dispatch(ActivationUser(userID));
          }}
        />

        {/* Page size + previous / next */}
        <Box
          dir="rtl"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">عدد الصفوف:</Typography>
            <TextField
              select
              size="small"
              value={pageSize}
              sx={{ minWidth: 80, '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
            >
              <MenuItem value={3}>3</MenuItem>
              <MenuItem value={5}>5</MenuItem>
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={20}>20</MenuItem>
            </TextField>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              variant="outlined"
              startIcon={<ArrowForwardIcon />}
            >
              السابق
            </Button>
            <Button
              onClick={() => setPage(page + 1)}
              disabled={page * pageSize >= totalCount}
              variant="outlined"
              endIcon={<ArrowBackIcon />}
            >
              التالي
            </Button>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
}
