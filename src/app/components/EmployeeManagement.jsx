"use client";
import React, { useEffect, useState } from "react";
import EmployeeTable from "./EmployeeTable";

const EmployeeManage = () => {
  const employeApi = "http://localhost:5000/api/employees/";

  const [data, setData] = useState([]);
  const [inputs, setInputs] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [roles, setRoles] = useState([]);

  const token = localStorage.getItem("token");

  // Fetch all employees
  const fetchEmployees = async () => {
    try {
      const res = await fetch(employeApi, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch employees");
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();

    // Set predefined roles (you can replace this with a fetch if needed)
    setRoles([
      "Chef",
      "Waiter",
      "Manager",
      "Cashier",
      "Delivery Driver",
      "Other",
    ]);
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  // Submit form (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `${employeApi}${editingId}` : employeApi;
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(inputs),
      });
      if (!res.ok) throw new Error("Failed to submit employee data");

      await fetchEmployees();
      setInputs({});
      setEditingId(null);
      document.getElementById("my_modal_3").close();
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  // Edit employee - populate form
  const handleUpdate = (item) => {
    setEditingId(item._id);
    setInputs(item);
    document.getElementById("my_modal_3").showModal();
  };

  // Delete employee
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${employeApi}${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete employee");
      await fetchEmployees();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const formClose = () => {
    setEditingId(null);
    setInputs({});
    document.getElementById("my_modal_3").close();
  };

  return (
    <>
      <div className="flex justify-between">
        <h1 className="text-[25px] font-semibold">Employee</h1>
        <button
          onClick={() => document.getElementById("my_modal_3").showModal()}
          className="btn border-blue-800 text-[14px] text-blue-800"
        >
          Add Employee
        </button>
      </div>

      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <button
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              type="button"
              onClick={formClose}
            >
              ✕
            </button>

            {["name", "phone", "email", "address"].map((field) => (
              <div className="form-control" key={field}>
                <label className="label">
                  <span className="label-text text-[14px] font-semibold">
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </span>
                </label>
                <input
                  type={
                    field === "email" ? "email" : field === "phone" ? "tel" : "text"
                  }
                  placeholder={`Enter ${field}`}
                  name={field}
                  value={inputs[field] || ""}
                  onChange={handleChange}
                  className="input input-bordered w-full"
                />
              </div>
            ))}

            {/* Role dropdown */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-[14px] font-semibold">Role</span>
              </label>
              <select
                name="role"
                value={inputs.role || ""}
                onChange={handleChange}
                className="select select-bordered w-full"
                required
              >
                <option value="" disabled>Select role</option>
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text text-[14px] font-semibold">Details</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                placeholder="Enter details"
                name="details"
                value={inputs.details || ""}
                onChange={handleChange}
              />
            </div>

            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary w-full">
                {editingId ? "Update" : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </dialog>

      <div className="overflow-x-auto mt-4">
        <table className="table">
          <thead className="text-xl font-semibold">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((employe, index) => (
              <EmployeeTable
                key={employe._id}
                index={index}
                name={employe.name}
                phone={employe.phone}
                email={employe.email}
                address={employe.address}
                status={employe.status}
                role={employe.role}
                details={employe.details}
                imageUrl={employe.imageUrl}
                updateUser={() => handleUpdate(employe)}
                deleteUser={() => handleDelete(employe._id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default EmployeeManage;
