import React, { useEffect, useState } from 'react'
import Nav from './nav'
import api from './service/api';

function BulkDataList() {

    const [data, setData] = useState([]);

    useEffect(()=>{
        getData();
    },[]);
    const getData = async() =>{
      const response = await api.get('/bulk-mail');

      const result = response.data;
      setData(result.data);
    }
  return (
    <>
        <Nav/>

<main className="flex justify-center px-4 md:px-6 py-10">

<div className="w-full max-w-5xl bg-white rounded-xl shadow-lg border border-gray-200 p-5 md:p-8">

  {/* Heading */}
  <div className="mb-6">
    <h2 className="text-2xl font-bold text-gray-800 mb-2">
      Mail List
    </h2>

    <p className="text-sm text-gray-500">
      View your uploaded mail records.
    </p>
  </div>

  {/* Table */}
  <div className="w-full overflow-x-auto border border-gray-200 rounded-lg">

    <table className="w-full text-sm text-left">

      {/* Table Header */}
      <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
        <tr>
          <th className="px-5 py-4 font-semibold">S.No</th>
          <th className="px-5 py-4 font-semibold">Date</th>
          <th className="px-5 py-4 font-semibold">From mail</th>
          <th className="px-5 py-4 font-semibold">To mail</th>
          <th className="px-5 py-4 font-semibold">Subject</th>
        </tr>
      </thead>

      {/* Table Body */}
      <tbody className="divide-y divide-gray-200">

        {data?.length > 0 ? (
          data.map((item, index) => (
            <tr
              key={item._id || index}
              className="hover:bg-gray-50 transition"
            >
              <td className="px-5 py-4 text-gray-600">
                {index + 1}
              </td>
              <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                {item.date
                  ? new Date(item.date).toLocaleDateString("en-GB")
                  : "-"}
              </td>

              <td className="px-5 py-4 font-medium text-gray-800">
                {item?.from_mail || ''}
              </td>
              <td className="px-5 py-4 font-medium text-gray-800">
                {item?.email || ''}
              </td>
              <td className="px-5 py-4 font-medium text-gray-800">
                {item?.subject || ''}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan="4"
              className="px-5 py-10 text-center text-gray-500"
            >
              No records found.
            </td>
          </tr>
        )}

      </tbody>

    </table>
  </div>

</div>
</main>

    </>
  )
}

export default BulkDataList