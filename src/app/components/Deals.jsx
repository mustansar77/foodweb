"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import burger from "../../public/assests/images/burger.jpg";
import { IoTrashBin } from "react-icons/io5";
const Deals = ({ menu }) => {
  const dealApi = "http://localhost:5000/api/deals/";

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const [items, setItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(200);
  const [discountedPrice, setDiscountedPrice] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredMenu, setFilteredMenu] = useState(menu || []);
  const [deal, setDeal] = useState({ dealName: "", dealNumber: "" });
  const [dealsData, setDealsData] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchDeals();
  }, []);

  useEffect(() => {
    setFilteredMenu(menu || []);
  }, [menu]);

  const fetchDeals = async () => {
    try {
      const res = await fetch(dealApi, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDealsData(data);
    } catch (err) {
      console.error("Failed to fetch deals", err);
    }
  };

  const handleQuantityChange = (index, quantity) => {
    const newItems = [...items];
    newItems[index].quantity = Math.max(1, quantity || 1);
    setItems(newItems);
    updateTotalPrice(newItems);
  };

  const updateTotalPrice = (itemsList) => {
    const newTotal = itemsList.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotalPrice(newTotal);
  };

  const handleDeleteItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    updateTotalPrice(newItems);
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filteredItems = menu.filter(
      (item) =>
        item.name.toLowerCase().includes(value) || item.desc.toLowerCase().includes(value)
    );
    setFilteredMenu(filteredItems);
  };

  const handleSelectMenuItem = (selectedItem) => {
    const existingIndex = items.findIndex((item) => item.itemId === selectedItem._id);
    if (existingIndex !== -1) {
      handleQuantityChange(existingIndex, items[existingIndex].quantity + 1);
    } else {
      const newItem = {
        itemId: selectedItem._id,
        dealName: selectedItem.name,
        price: parseInt(selectedItem.price),
        quantity: 1,
      };
      setItems((prev) => [...prev, newItem]);
      setTotalPrice((prev) => prev + newItem.price);
    }
    setSearchTerm("");
    setFilteredMenu(menu || []);
  };

  const resetForm = () => {
    setDeal({ dealName: "", dealNumber: "" });
    setItems([]);
    setTotalPrice(200);
    setDiscountedPrice("");
    setEditId(null);
  };

  const handleDealSubmit = async () => {
    if (!deal.dealName || !deal.dealNumber) {
      alert("Please fill in all the deal details!");
      return;
    }

    if (editId) {
      await updateDeal();
    } else {
      await createDeal();
    }
  };

  const updateDeal = async () => {
    const payload = {
      dealName: deal.dealName,
      dealNumber: deal.dealNumber,
      items: items.map((item) => ({
        menuItem: item.itemId, // backend expects `menuItem` field on update
        quantity: item.quantity,
        price: item.price,
      })),
      totalPrice,
      discountedPrice,
    };

    try {
      const res = await fetch(`${dealApi}${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to update deal");

      fetchDeals();
      resetForm();
    } catch (err) {
      console.error("Error updating deal", err);
    }
  };

  const createDeal = async () => {
    const payload = {
      dealName: deal.dealName,
      dealNumber: deal.dealNumber,
      items: items.map((item) => ({
        menuItem: item.itemId, // backend expects `menuItem` field on create as well
        quantity: item.quantity,
        price: item.price,
      })),
      totalPrice,
      discountedPrice,
    };

    try {
      const res = await fetch(dealApi, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to create deal");

      fetchDeals();
      resetForm();
    } catch (err) {
      console.error("Error creating deal", err);
    }
  };

  const handleDeleteDeal = async (id) => {
    try {
      const res = await fetch(`${dealApi}${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete deal");

      fetchDeals();
    } catch (err) {
      console.error("Error deleting deal", err);
    }
  };

  const handleEditDeal = (deal) => {
    const mappedItems = deal.items.map((item) => ({
      itemId: item.menuItem._id,
      dealName: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    console.log("deal.items:", deal.items);
    deal.items.forEach((item, i) => {
      console.log(`Item ${i}:`, item);
      console.log(`Item ${i} menuItem:`, item.menuItem);
    });
    // const menuItemIds = deal._id


    // alert(`The menu item ids are: ${menuItemIds}`);

    setDeal({ dealName: deal.dealName, dealNumber: deal.dealNumber });
    setItems(mappedItems);
    setTotalPrice(deal.totalPrice || 200);
    setDiscountedPrice(deal.discountedPrice || "");
    setEditId(deal._id);
  };

  return (
    <div className="drawer drawer-end z-50">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex justify-end">
        <label htmlFor="my-drawer-4" className="drawer-button btn btn-primary">
          {editId ? "Edit Deal" : "Create Deal"}
        </label>
      </div>
      <div className="drawer-side">
        <label htmlFor="my-drawer-4" className="drawer-overlay"></label>
        <div className="p-6 space-y-4 bg-cyan-50 w-[25%] h-full overflow-auto">
          <h2 className="text-lg font-bold">{editId ? "Edit Deal" : "Create New Deal"}</h2>
          <div className="flex flex-col gap-5">
            <input
              type="text"
              value={deal.dealName}
              onChange={(e) => setDeal((prev) => ({ ...prev, dealName: e.target.value }))}
              placeholder="Deal Name"
              className="input input-bordered w-full"
            />
            <input
              type="text"
              value={deal.dealNumber}
              onChange={(e) => setDeal((prev) => ({ ...prev, dealNumber: e.target.value }))}
              placeholder="Deal Number"
              className="input input-bordered w-full"
            />
            <table className="table-auto w-full text-left">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>❌</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.dealName}</td>
                    <td>
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantityChange(index, parseInt(e.target.value) || 1)
                        }
                        className="input input-bordered w-16 text-center"
                      />
                    </td>
                    <td>${item.price * item.quantity}</td>
                    <td>
                      <button onClick={() => handleDeleteItem(index)}>
                        <IoTrashBin />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <input
              type="text"
              placeholder="Search item"
              value={searchTerm}
              onChange={handleSearch}
              className="input input-bordered w-full"
            />
            {searchTerm && (
              <ul className="bg-white border rounded mt-1 max-h-32 overflow-y-auto">
                {filteredMenu.map((item, i) => (
                  <li
                    key={i}
                    onClick={() => handleSelectMenuItem(item)}
                    className="p-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {item.name} - ${item.price}
                  </li>
                ))}
              </ul>
            )}

            <p className="font-bold">
              Total Price: ${totalPrice}
              {/* {discountedPrice && (
                <span className="text-green-600 ml-2">Discounted Price: ${discountedPrice}</span>
              )} */}
            </p>
            <input
              type="text"
              placeholder="Discounted Price"
              value={discountedPrice}
              onChange={(e) => setDiscountedPrice(e.target.value)}
              className="input input-bordered w-full"
            />

            <button className="btn btn-primary w-full" onClick={handleDealSubmit}>
              {editId ? "Update Deal" : "Create Deal"}
            </button>

            {editId && (
              <button className="btn btn-secondary w-full" onClick={resetForm}>
                Cancel Edit
              </button>
            )}

            <hr />

            <h3 className="text-lg font-bold">All Deals</h3>
            <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto">
              {dealsData.length === 0 && <p>No deals found</p>}
              {dealsData.map((deal) => (
                <div
                  key={deal._id}
                  className="p-3 border rounded flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold">{deal.dealName}</p>
                    <p>Number: {deal.dealNumber}</p>
                  </div>
                  <div className="space-x-2">
                    <button
                      onClick={() => handleEditDeal(deal)}
                      className="btn btn-sm btn-info"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteDeal(deal._id)}
                      className="btn btn-sm btn-error"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
      <div className="grid grid-cols-5 gap-4 p-6">
        {dealsData.map((deal, index) => (
          <div key={index} className="card bg-base-100 shadow-xl">
            <Image src={burger} alt="Deal" className="rounded-[11px]" />
            <div className="card-body">
              <div className="flex justify-between">
                <h2 className="card-title">{deal.dealName}</h2>
                <p>No: {deal.dealNumber}</p>
              </div>
              <div>
                <h3 className="font-bold">Items:</h3>
                <ul>
                  {deal.items.map((item, i) => (
                    <li key={i}>
                      {item.quantity}x {item.dealName} - ${item.price * item.quantity}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="font-bold">Total Price: ${deal.totalPrice}</p>
              {deal.discountedPrice && <p>Discounted: ${deal.discountedPrice}</p>}
              <div className="flex gap-2 mt-2">
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => handleDeleteDeal(deal._id)}
                >
                  Delete
                </button>
                <button
                  className="bg-green-500 text-white px-3 py-1 rounded"
                  onClick={() => handleEditDeal(deal)}
                >
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Deals;



