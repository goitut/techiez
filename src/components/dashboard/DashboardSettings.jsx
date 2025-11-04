import React from 'react'

function DashboardSettings() {
  return (
      <div className="bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">
        Application Settings
      </h2>
      
      <div className="space-y-8">
        {/* Notifications Section */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Notifications</h3>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Email Notifications</p>
              <p className="text-sm text-gray-500">Receive updates and news in your inbox.</p>
            </div>
            <label htmlFor="email-toggle" className="flex items-center cursor-pointer">
              <div className="relative">
                <input type="checkbox" id="email-toggle" className="sr-only" defaultChecked />
                <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
                <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition"></div>
              </div>
            </label>
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg mt-4">
            <div>
              <p className="font-medium text-gray-900">Push Notifications</p>
              <p className="text-sm text-gray-500">Get real-time alerts on your devices.</p>
            </div>
            <label htmlFor="push-toggle" className="flex items-center cursor-pointer">
              <div className="relative">
                <input type="checkbox" id="push-toggle" className="sr-only" />
                <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
                <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition"></div>
              </div>
            </label>
          </div>
        </div>

        {/* Theme Section */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Theme</h3>
          <div className="p-4 border rounded-lg">
            <p className="font-medium text-gray-900 mb-2">Appearance</p>
            <select className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Light Mode</option>
              <option>Dark Mode</option>
              <option>System Default</option>
            </select>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4 border-t mt-8">
          <button className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition duration-300">
            Save Changes
          </button>
        </div>
      </div>
      
      {/* Basic CSS to make the toggle switch work */}
      <style>{`
        input:checked ~ .dot {
          transform: translateX(100%);
          background-color: #48bb78;
        }
        input:checked ~ .block {
            background-color: #c6f6d5;
        }
      `}</style>
    </div>
  );
}

export default DashboardSettings