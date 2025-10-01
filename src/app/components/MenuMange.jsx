"use client";
import React, { useState, useEffect } from "react";
import { menuItem } from "./Items.js"; // Adjust the path as necessary
import MenuCard from "./MenuCard";
import Deals from "./Deals";

const MenuMange = () => {
  const [items, setItem] = useState([]);
  const [inputs, setInputs] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);
  const token = localStorage.getItem("token");

  const menuApi = "http://localhost:5000/api/menu/";

  // 👇 Fetch items from API on mount
  useEffect(() => {
    fetch(menuApi, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setItem(data);
        } else {
          console.error("API response is not an array:", data);
        }
      })
      .catch((err) => console.error("Failed to fetch menu items:", err));

  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${menuApi}${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete the item");
      }

      const updatedItems = items.filter((item) => item._id !== id);
      setItem(updatedItems);
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };
  const handelUpdate = (item) => {
    setEditingIndex(item._id);
    setInputs(item);
    document.getElementById("my_modal_3").showModal();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingIndex !== null) {
        const response = await fetch(`${menuApi}${editingIndex}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(inputs),
        });

        if (!response.ok) {
          throw new Error("Failed to update menu item");
        }

        const updatedItem = await response.json();

        const updatedItems = items.map((item) =>
          item._id === editingIndex ? updatedItem : item
        );
        setItem(updatedItems);
        setEditingIndex(null);
      } else {
        const response = await fetch(menuApi, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(inputs),
        });

        if (!response.ok) {
          throw new Error("Failed to add new menu item");
        }

        const newItem = await response.json();
        setItem([...items, newItem]);
      }
    } catch (error) {
      console.error("Error submitting item:", error);
    }

    setInputs({});
    document.getElementById("my_modal_3").close();
  };


  const formClose = () => {
    setEditingIndex(null);
    setInputs({});
    document.getElementById("my_modal_3").close();
  };

  return (
    <>
      <div className="w-[100%] h-[100%] overflow-y-auto">
        <div role="tablist" className="tabs tabs-lifted">
          <input
            type="radio"
            name="my_tabs_2"
            role="tab"
            className="tab w-[90%] text-[1rem]"
            aria-label="Items"
          />
          <div
            role="tabpanel"
            className="tab-content w-[100%] bg-base-100 border-base-300 rounded-box p-6 overflow-y-auto"
          >
            <div className="flex justify-end mb-[50px]">
              <button
                onClick={() => {
                  setEditingIndex(null);
                  setInputs({});
                  document.getElementById("my_modal_3").showModal();
                }}
                className="btn border-blue-800 text-[14px] text-blue-800"
              >
                Add Menu
              </button>
            </div>

            <div className="flex justify-end">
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

                    <h1 className="text-black text-[25px]">
                      {editingIndex !== null ? "Edit Item" : "Add Item"}
                    </h1>

                    <input
                      type="file"
                      className="file-input file-input-bordered file-input-info w-full max-w-xs"
                      name="image"
                    />

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text text-[14px] font-semibold">
                          Name
                        </span>
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Item Name"
                        name="name"
                        value={inputs.name || ""}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text text-[14px] font-semibold">
                          Price
                        </span>
                      </label>
                      <input
                        type="text"
                        name="price"
                        placeholder="Enter Item Price"
                        value={inputs.price || ""}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text text-[14px] font-semibold">
                          Description
                        </span>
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
                      <button
                        type="button"
                        className="btn btn-outline btn-error"
                        onClick={formClose}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-outline btn-success"
                      >
                        {editingIndex !== null ? "Update Menu" : "Add Menu"}
                      </button>
                    </div>
                  </form>
                </div>
              </dialog>
            </div>
            <div className="grid grid-cols-3 gap-5 overflow-y-auto">
              {items.map((item, index) => (
                <MenuCard
                  name={item.name}
                  key={index}
                  index={index}
                  price={item.price}
                  desc={item.desc}
                  image={item.image}
                  deleteIndex={() => handleDelete(item._id)}
                  updateIndex={() => handelUpdate(item)}
                />
              ))}
            </div>
          </div>

          <input
            type="radio"
            name="my_tabs_2"
            role="tab"
            className="tab text-[1rem]"
            aria-label="Deals"
            defaultChecked
          />
          <div
            role="tabpanel"
            className="tab-content bg-base-100 border-base-300 rounded-box p-6"
          >
            <Deals menu={items} />
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuMange;
