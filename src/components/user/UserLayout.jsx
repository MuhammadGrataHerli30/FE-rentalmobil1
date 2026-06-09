import React from 'react';
import UserNavbar from './UserNavbar';
import UserSidebar from './UserSidebar';

const UserLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <UserNavbar />
      <div className="flex">
        <UserSidebar />
        <main className="flex-1 p-6 md:ml-64">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default UserLayout;