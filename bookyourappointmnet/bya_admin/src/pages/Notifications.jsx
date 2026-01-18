import React, { useEffect, useState } from 'react';
import { SERVER } from '@/constant/constant';
import axios from 'axios';
import { Button } from "@windmill/react-ui";
import { config } from '@/App';
import { notifyError, notifySuccess } from '@/utils/toast';

function Notifications() {
  const [data, setData] = useState([]);


  // ✅ Fetch Notification Templates
  const fetchData = async () => {
    try {
      const res = await axios.get(`${SERVER}/v1/admin/access-control/notification`);
      if (res.data) {
        setData(res.data.templates);
      }
    } catch (error) {
      console.error("Error fetching data:", error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Handle Submit for each template
  const handleSubmit = async (id) => {
    const currentData = data?.find(i => i?._id === id)
    try {
      await axios.patch(`${SERVER}/v1/admin/access-control/notification/${id}`, {
        title: currentData?.title,
        body: currentData?.body,
      }, config);
      notifySuccess("Notification Template Updated Successfully");
    } catch (error) {
      console.error("Error updating template:", error.message);
      notifyError('Error updating template!')
    }
  };

  return (
    <div className="flex flex-wrap  gap-6 my-10 px-4 md:px-10 lg:px-20">
      {data.map((template) => (
        <form
          key={template._id}
          className="w-full dark:bg-gray-800 bg-white max-w-lg p-6 rounded-lg shadow-md"
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Edit Template</h2>

          {/* Title Input */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2 dark:text-white ">Title:</label>
            <input
              type="text"
              value={template.title}
              onChange={(e) =>
                setData((prev) =>
                  prev.map((item) =>
                    item._id === template._id ? { ...item, title: e.target.value } : item
                  )
                )
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              placeholder="Enter Template Title"
            />
          </div>

          {/* Body Textarea */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2 dark:text-white ">Body:</label>
            <textarea
              value={template.body}
              onChange={(e) =>
                setData((prev) =>
                  prev.map((item) =>
                    item._id === template._id ? { ...item, body: e.target.value } : item
                  )
                )
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary h-40"
              placeholder="Enter Template Body"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button
              type="submit"
              onClick={(e) => {
                e.preventDefault()
                handleSubmit(template?._id)
              }}
              className="bg-primary text-white px-5 py-2 rounded-lg hover:bg-primary-dark transition duration-300"
            >
              Save Template
            </Button>
          </div>
        </form>
      ))}
    </div>
  );
}

export default Notifications;
