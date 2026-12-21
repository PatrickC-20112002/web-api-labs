import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button
} from '@mui/material';
import AuthContext from '../contexts/authContext';

export default function SiteHeader() {
  const { user, isAuthenticated, signout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    signout();
    navigate('/login', { replace: true });
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Tasky
        </Typography>

        {isAuthenticated ? (
          <>
            <Typography sx={{ mr: 2 }}>
              Welcome, {user.username}
            </Typography>

            <Button color="inherit" component={Link} to="/tasks">
              Tasks
            </Button>

            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>

            <Button color="inherit" component={Link} to="/register">
              Register
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}