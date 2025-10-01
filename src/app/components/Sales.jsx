"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import 'chart.js/auto';

const Sales = () => {
  const tableData = [
    {
      orderId: "ORD001",
      totalPrice: 45.99,
      items: "Pizza, Salad",
      paymentType: "Credit Card",
      employeeId: "EMP123",
      orderDate: "2024-11-01",
      lastUpdated: "2024-11-10",
    },
    {
      orderId: "ORD002",
      totalPrice: 29.5,
      items: "Burger, Fries",
      paymentType: "Cash",
      employeeId: "EMP124",
      orderDate: "2024-11-02",
      lastUpdated: "2024-11-11",
    },
    {
      orderId: "ORD003",
      totalPrice: 75.3,
      items: "Steak, Wine",
      paymentType: "Debit Card",
      employeeId: "EMP125",
      orderDate: "2024-11-03",
      lastUpdated: "2024-11-12",
    },
    {
      orderId: "ORD004",
      totalPrice: 12.99,
      items: "Coffee, Muffin",
      paymentType: "Credit Card",
      employeeId: "EMP126",
      orderDate: "2024-11-04",
      lastUpdated: "2024-11-13",
    },
    {
      orderId: "ORD005",
      totalPrice: 53.6,
      items: "Pasta, Soda",
      paymentType: "Credit Card",
      employeeId: "EMP123",
      orderDate: "2024-11-05",
      lastUpdated: "2024-11-14",
    },
    {
      orderId: "ORD006",
      totalPrice: 34.2,
      items: "Tacos, Guacamole",
      paymentType: "Cash",
      employeeId: "EMP127",
      orderDate: "2024-11-06",
      lastUpdated: "2024-11-15",
    },
  ];


  const Line = dynamic(() => import('react-chartjs-2').then((mod) => mod.Line), {
    ssr: false,
  });

  const Bar = dynamic(() => import('react-chartjs-2').then((mod) => mod.Bar), {
    ssr: false,
  });

  const lineChartData = {
    labels: ['January', 'February', 'March', 'April', 'May'],
    datasets: [
      {
        label: 'Sales of 2024',
        data: [65, 59, 80, 81, 56],
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  };

  const barChartData = {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [
      {
        label: 'Sales of 2024',
        data: [12, 19, 3, 5, 2, 3],
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 206, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(153, 102, 255, 0.2)',
          'rgba(255, 159, 64, 0.2)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <>
      <div className='flex flex-col overflow-y-hidden'>


        <div className='flex gap-[120px]  h-[50%] mt-5'>
          <div style={{ width: '700px', height: '700px' }}>

            <Line data={lineChartData} />
          </div>

          <div style={{ width: '700px', height: '700px' }}>

            <Bar data={barChartData} />
          </div>
        </div>

        <div>

          <div className='flex justify-between mt-5'>

            <h1 className='text-[24px] font-semibold'>Table Title</h1>
            <div className='flex gap-2'>
              <div>
                <label htmlFor="">Start Date</label> <br />
                <input type="date" className=' py-4 px-6 text-[13px] rounded-[5px] border-[1px] border-[gray]' />
              </div>
              <div>
                <label htmlFor="">End Date</label> <br />

                <input type="date" className=' py-4 px-6 text-[13px] rounded-[5px] border-[1px] border-[gray]' />
                <button className=" bg-red-500 text-white py-5 px-8 text-[13px] ml-2 rounded-[5px]">Fetch Data</button>
              </div>

            </div>
          </div>

          <div>



            <table className="table table-xs mt-5">
              <thead>
                <tr >
                  <th className='p-5'>Order ID</th>
                  <th>Total Price</th>
                  <th>Items</th>
                  <th>Payment Type</th>
                  <th>Employee ID</th>
                  <th>Order Date</th>
                  <th>Last Updated</th>
                </tr>
              </thead>
              <tbody>
                {
                  tableData.map((order, index) => {
                    return <tr key={index}>
                      <th className='p-3'>{order.orderId}</th>
                      <td>{order.totalPrice}</td>
                      <td>{order.items}</td>
                      <td>{order.paymentType}</td>
                      <td>{order.employeeId}</td>
                      <td>{order.orderDate}</td>
                      <td>{order.lastUpdated}</td>
                    </tr>
                  })
                }

              </tbody>

            </table>

          </div>
        </div>


      </div>
    </>
  );
};

export default Sales;
