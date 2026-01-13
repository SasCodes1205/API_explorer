import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PublicRoute from '../components/PublicRoute';
import PrivateRoute from '../components/PrivateRoute';
import { Homepage } from '../containers/Home/Home';
import LoginPage from '../containers/Auth';
import NavBar from '../components/Navbar';
import Reviews from '../components/Reviews';
import Footer from '../components/Footer';
import CodeSnippet from '../components/CodeSnippet';
import { SelectMenu } from '../components/SelectMenu';
import SideBar from '../components/SideBar';
import ApiDocs from '../containers/Docs/Docs';
import AddSectionForm from '../components/AddSectionForm';
import AdminUsers from '../components/AdminSideMenu';
import UsersTable from '../components/AdminUsers';
import Dashboard from '../containers/Admin/Dashboard';
import AdminEndpoints from '../components/AdminEndpoints';
import RegisterPage from '../containers/Auth/Register';
import EndpointAttributesTable from '../components/EndpointAttributeTable';
import ApiTester from '../components/ApiTester';
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public pages: only accessible if NOT logged in */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Private pages: only accessible if logged in */}
      <Route element={<PrivateRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/navbar" element={<NavBar />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/codesnippet" element={<CodeSnippet />} />
        <Route path="/selectmenu" element={<SelectMenu />} />
        <Route path="/sidebar" element={<SideBar />} />
        <Route path="/docs" element={<ApiDocs />} />
        <Route path="/form" element={<AddSectionForm />} />
        <Route path="/admin-sidebar" element={<AdminUsers />} />
        <Route path="/users" element={<UsersTable />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/endpoints" element={<AdminEndpoints />} />
        <Route path="/attr" element={<EndpointAttributesTable />} />
        <Route path="/test" element={<ApiTester />} />

      </Route>

      
      <Route path="/" element={<PublicRoute />}>
        <Route index element={<LoginPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
