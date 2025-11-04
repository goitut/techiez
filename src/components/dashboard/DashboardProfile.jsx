import React from 'react'

function DashboardProfile() {
  return (
        <div className="bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">
        Your Profile Information
      </h2>
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Full Name</p>
          <p className="mt-1 text-lg text-gray-900">Jane Doe</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Email Address</p>
          <p className="mt-1 text-lg text-gray-900">jane.doe@example.com</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Bio</p>
          <p className="mt-1 text-lg text-gray-900">
            React developer with a passion for creating beautiful and functional user interfaces.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DashboardProfile