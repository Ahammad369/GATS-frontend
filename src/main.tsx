
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App';
import RegisterTraveler from './users/RegisterTraveler';
import RegisterDriver from './users/RegisterDriver';
import RegisterAdmin from './users/RegisterAdmin';
import TravelerDashboard from './users/dashboard/TravelerDashboard';
import DriverDashboard from './users/dashboard/DriverDashboard';
import AdminDashboard from './users/dashboard/AdminDashboard';
import BookNow from './users/traveler/BookNow';
import ScheduleTrip from './users/traveler/ScheduleTrip';
import MyBookings from './users/traveler/MyBookings';
import TravelerProfile from './users/traveler/TravelerProfile';
import PaymentMethods from './users/traveler/PaymentMethods';
import TravelerSupport from './users/traveler/TravelerSupport';
import MyVehicles from './users/driver/MyVehicles';
import TripRequests from './users/driver/TripRequests';
import TripHistory from './users/driver/TripHistory';
import Earnings from './users/driver/Earnings';
import DriverProfile from './users/driver/DriverProfile';
import DriverSupport from './users/driver/DriverSupport';
import ManagePassengers from './users/admin/ManagePassengers';
import ManageDrivers from './users/admin/ManageDrivers';
import ManageVehicles from './users/admin/ManageVehicles';
import BookingsOverview from './users/admin/BookingsOverview';
import ReportsAnalytics from './users/admin/ReportsAnalytics';
import AdminSupport from './users/admin/AdminSupport';
import UserInfo from './users/UserInfo';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/register-traveler" element={<RegisterTraveler />} />
        <Route path="/register-driver" element={<RegisterDriver />} />
        <Route path="/register-admin" element={<RegisterAdmin />} />
        <Route path="/dashboard/traveler" element={<TravelerDashboard />} />
        <Route path="/dashboard/driver" element={<DriverDashboard />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/traveler/book-now" element={<BookNow />} />
        <Route path="/traveler/schedule-trip" element={<ScheduleTrip />} />
        <Route path="/traveler/my-bookings" element={<MyBookings />} />
        <Route path="/traveler/profile" element={<TravelerProfile />} />
        <Route path="/traveler/payment-methods" element={<PaymentMethods />} />
        <Route path="/traveler/support" element={<TravelerSupport />} />
        <Route path="/driver/my-vehicles" element={<MyVehicles />} />
        <Route path="/driver/trip-requests" element={<TripRequests />} />
        <Route path="/driver/trip-history" element={<TripHistory />} />
        <Route path="/driver/earnings" element={<Earnings />} />
        <Route path="/driver/profile" element={<DriverProfile />} />
        <Route path="/driver/support" element={<DriverSupport />} />
        <Route path="/admin/manage-passengers" element={<ManagePassengers />} />
        <Route path="/admin/manage-drivers" element={<ManageDrivers />} />
        <Route path="/admin/manage-vehicles" element={<ManageVehicles />} />
        <Route path="/admin/bookings-overview" element={<BookingsOverview />} />
        <Route path="/admin/reports-analytics" element={<ReportsAnalytics />} />
        <Route path="/admin/support" element={<AdminSupport />} />
        <Route path="/user-info" element={<UserInfo />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
