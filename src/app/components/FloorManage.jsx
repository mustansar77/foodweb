"use client";
import React, { useState, useEffect } from "react";
import tableImage from "../../public/assests/images/TableRes.svg";
import Image from "next/image";
import { IoTrashBin } from "react-icons/io5";

const FloorManage = () => {
  const [data, setData] = useState([]);
  const [inputs, setInputs] = useState({});
  const [tables, setTables] = useState({});
  const [tableInput, setTableInput] = useState({});
  const [currentFloorId, setCurrentFloorId] = useState(null);
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    const storedFloors = JSON.parse(localStorage.getItem("floors"));
    const storedTables = JSON.parse(localStorage.getItem("tables"));

    if (storedFloors) {
      setData(storedFloors);
      if (storedFloors.length > 0) {
        setActiveTab(storedFloors[0].id);
      }
    }
    if (storedTables) {
      setTables(storedTables);
    }
  }, []);

  const handleDeleteFloor = (floorId) => {
    const updatedFloors = data.filter((floor) => floor.id !== floorId);
    const updatedTables = { ...tables };
    delete updatedTables[floorId];

    setData(updatedFloors);
    setTables(updatedTables);

    localStorage.setItem("floors", JSON.stringify(updatedFloors));
    localStorage.setItem("tables", JSON.stringify(updatedTables));

    if (activeTab === floorId && updatedFloors.length > 0) {
      setActiveTab(updatedFloors[0].id);
    } else if (updatedFloors.length === 0) {
      setActiveTab(null);
    }
  };

  const handleDeleteTable = (floorId, index) => {
    const updatedFloorTables = [...(tables[floorId] || [])];
    updatedFloorTables.splice(index, 1);

    const updatedTables = {
      ...tables,
      [floorId]: updatedFloorTables,
    };

    setTables(updatedTables);
    localStorage.setItem("tables", JSON.stringify(updatedTables));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleNewTableChange = (e) => {
    const { name, value } = e.target;
    setTableInput((values) => ({ ...values, [name]: value }));
  };

  const tablePopup = (floorId) => {
    setCurrentFloorId(floorId);
    document.getElementById("my_modal_4").showModal();
  };

  const addNewTable = (e) => {
    e.preventDefault();
    if (currentFloorId !== null) {
      const updatedTables = {
        ...tables,
        [currentFloorId]: [...(tables[currentFloorId] || []), tableInput],
      };
      setTables(updatedTables);
      localStorage.setItem("tables", JSON.stringify(updatedTables));
    }

    setTableInput({});
    document.getElementById("my_modal_4").close();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newFloor = {
      id: Date.now(),
      name: inputs.name,
      desc: inputs.desc,
    };
    const updatedData = [...data, newFloor];
    setData(updatedData);
    localStorage.setItem("floors", JSON.stringify(updatedData));
    setInputs({});
    setActiveTab(newFloor.id);
    document.getElementById("my_modal_3").close();
  };

  const formClose = () => {
    document.getElementById("my_modal_3").close();
  };

  return (
    <>
      <div className="flex justify-between">
        <h1 className="text-[25px] font-semibold">Floor Management</h1>
        <button
          onClick={() => document.getElementById("my_modal_3").showModal()}
          className="btn border-blue-800 text-[14px] text-blue-800"
        >
          Add Floor
        </button>
      </div>

      {/* Add Floor Modal */}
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
            <h1 className="text-black text-[25px]">Add Floor</h1>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-[14px] font-semibold">Floor</span>
              </label>
              <input
                type="text"
                placeholder="Enter Floor Name"
                name="name"
                value={inputs.name || ""}
                onChange={handleChange}
                className="input input-bordered w-full"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-[14px] font-semibold">Description</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                placeholder="Enter details"
                name="desc"
                value={inputs.desc || ""}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="flex justify-end gap-[10px] mt-6">
              <button type="button" className="btn btn-outline btn-error" onClick={formClose}>
                Cancel
              </button>
              <button className="btn btn-outline btn-success">Add Floor</button>
            </div>
          </form>
        </div>
      </dialog>

      {/* Tabs */}
      <div className="tabs mt-6 flex flex-wrap gap-4">
        {data.map((floor) => (
          <div key={floor.id} className="flex items-center gap-2">
            <a
              onClick={() => setActiveTab(floor.id)}
              className={`tab tab-bordered ${activeTab === floor.id ? "tab-active" : ""}`}
            >
              {floor.name}
            </a>
            <button onClick={() => handleDeleteFloor(floor.id)} className="text-red-500">
              <IoTrashBin />
            </button>
          </div>
        ))}
      </div>

      {/* Floor Content */}
      <div className="mt-6 overflow-y-auto">
        {data.map(
          (floor) =>
            activeTab === floor.id && (
              <div
                key={floor.id}
                className="p-6 border rounded-lg shadow-md flex gap-5 justify-between"
              >
                <div className="w-full">
                  <h2 className="text-xl font-semibold">{floor.name}</h2>
                  <p className="mb-4">{floor.desc}</p>
                  <div className="grid grid-cols-5 gap-4">
                    {(tables[floor.id] || []).map((tableData, index) => (
                      <div key={index} className="card bg-base-100 shadow-xl relative">
                        <button
                          onClick={() => handleDeleteTable(floor.id, index)}
                          className="absolute top-2 right-2 text-red-500"
                        >
                          <IoTrashBin />
                        </button>
                        <figure className="px-10 pt-10">
                          <Image src={tableImage} alt="Table" />
                        </figure>
                        <div className="card-body text-center">
                          <h3 className="card-title">{tableData.FloorNumber}</h3>
                          <p>{tableData.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => tablePopup(floor.id)}
                  className="btn border-blue-800 text-[14px] text-blue-800 mt-4"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </button>
              </div>
            )
        )}
      </div>

      {/* Add Table Modal */}
      <dialog id="my_modal_4" className="modal">
        <div className="modal-box">
          <form className="space-y-4" onSubmit={addNewTable}>
            <h1 className="text-black text-[25px]">Add New Table</h1>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-[14px] font-semibold">Enter Floor Number</span>
              </label>
              <input
                type="text"
                placeholder="Enter Floor Number"
                name="FloorNumber"
                value={tableInput.FloorNumber || ""}
                onChange={handleNewTableChange}
                className="input input-bordered w-full"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-[14px] font-semibold">Description</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                placeholder="Enter details"
                name="description"
                value={tableInput.description || ""}
                onChange={handleNewTableChange}
              ></textarea>
            </div>
            <div className="flex justify-end gap-[10px] mt-6">
              <button
                type="button"
                className="btn btn-outline btn-error"
                onClick={() => document.getElementById("my_modal_4").close()}
              >
                Cancel
              </button>
              <button className="btn btn-outline btn-success">Add Table</button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
};

export default FloorManage;
