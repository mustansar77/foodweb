import React from 'react'

const EmployeeTable = ({ index, name, role, status, phone, email, address, details, imageUrl, deleteUser, updateUser }) => {
  return (
    <>
      <tr>
        <th>
          {index + 1}
        </th>
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src={imageUrl || "https://img.daisyui.com/images/profile/demo/2@94.webp"}
                  alt="Avatar"
                />
              </div>
            </div>
            <div>
              <div className="font-bold">
                {name}
              </div>

            </div>
          </div>
        </td>
        <td>
          {role}
          <br />
        </td>
        <td>{phone}</td>
        <td>{email}</td>
        <td>{address}</td>
        <th>
          {status ? (
            <div className="badge badge-info gap-2 py-3">
              Active
            </div>
          ) : (
            <div className="badge badge-error gap-2 py-3">
              Deactive
            </div>
          )}
        </th>

        {/* <td>
          <button className="btn btn-success" onClick={employeDetail}>View details</button>
          
        {details}
      </td> */}
        <td className='flex gap-2'>
          <button className=" bg-red-500 text-white p-2 rounded-[5px]" onClick={deleteUser}>Delete</button>

          <button className="bg-green-600 text-white p-2 rounded-[5px]" onClick={updateUser}>Update</button>

        </td>
      </tr >

    </>
  )
}

export default EmployeeTable