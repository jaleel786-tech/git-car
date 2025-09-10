import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/owner/Title'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const { axios, isOwner, currency } = useAppContext()
  const navigate = useNavigate()

  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  })

  const [cars, setCars] = useState([])

  // Fetch dashboard stats
  const fetchDashboardData = async () => {
    try {
      const res = await axios.get('/api/owner/dashboard')
      if (res.data.success) {
        setData(res.data.dashboardData)
      } else {
        toast.error(res.data.message || 'Failed to load dashboard')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  // Fetch owner cars
  const fetchOwnerCars = async () => {
    try {
      const res = await axios.get('/api/owner/cars')
      if (res.data.success) {
        setCars(res.data.cars)
      } else {
        toast.error(res.data.message || 'Failed to load cars')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData()
      fetchOwnerCars()
    }
  }, [isOwner, axios])

  return (
    <div className="px-4 pt-10 md:px-10 flex-1">
      <Title
        title="Owner Dashboard"
        subTitle="Monitor platform stats, bookings, and manage your cars."
      />

      {/* Dashboard Stats */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-3xl">
        <div className="flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor">
          <div>
            <h1 className="text-xs text-gray-500">Total Cars</h1>
            <p className="text-lg font-semibold">{data.totalCars}</p>
          </div>
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
            <img src={assets.carIconColored} alt="icon" className="h-4 w-4" />
          </div>
        </div>
        <div className="flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor">
          <div>
            <h1 className="text-xs text-gray-500">Total Bookings</h1>
            <p className="text-lg font-semibold">{data.totalBookings}</p>
          </div>
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
            <img src={assets.listIconColored} alt="icon" className="h-4 w-4" />
          </div>
        </div>
        <div className="flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor">
          <div>
            <h1 className="text-xs text-gray-500">Pending</h1>
            <p className="text-lg font-semibold">{data.pendingBookings}</p>
          </div>
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
            <img src={assets.cautionIconColored} alt="icon" className="h-4 w-4" />
          </div>
        </div>
        <div className="flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor">
          <div>
            <h1 className="text-xs text-gray-500">Confirmed</h1>
            <p className="text-lg font-semibold">{data.completedBookings}</p>
          </div>
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
            <img src={assets.listIconColored} alt="icon" className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Cars Section */}
      <div className="mt-10">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-lg font-medium">Your Cars</h1>
          <button
            onClick={() => navigate('/owner/add-car')}
            className="px-4 py-2 bg-primary text-white rounded-md"
          >
            Add Car
          </button>
        </div>

        {cars.length === 0 ? (
          <p className="text-gray-400">You have not added any cars yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {cars.map((car) => (
              <div key={car._id} className="border border-borderColor rounded-md p-3">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-32 object-cover rounded-md mb-2"
                />
                <p className="font-medium">{car.brand} {car.model}</p>
                <p className="text-sm text-gray-500">{car.category}</p>
                <p className="text-sm text-gray-500">{currency}{car.pricePerDay} / day</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Bookings & Revenue */}
      <div className="flex flex-wrap items-start gap-6 mt-10 w-full">
        {/* Recent Bookings */}
        <div className="p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full">
          <h1 className="text-lg font-medium">Recent Bookings</h1>
          <p className="text-gray-500">Latest customer bookings</p>

          {data.recentBookings.length === 0 ? (
            <p className="text-sm text-gray-400 mt-4">No recent bookings</p>
          ) : (
            data.recentBookings.map((booking, index) => (
              <div key={index} className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                    <img src={assets.listIconColored} alt="booking icon" className="h-5 w-5" />
                  </div>
                  <div>
                    <p>
                      {booking?.car?.brand} {booking?.car?.model}
                    </p>
                    <p className="text-sm text-gray-500">
                      {booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <p className="text-sm text-gray-500">
                    {currency}{Number(booking.price).toFixed(2)}
                  </p>
                  <p className="px-3 py-0.5 border border-borderColor rounded-full text-sm">
                    {booking.status}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Monthly Revenue */}
        <div className="p-4 md:p-6 border border-borderColor rounded-md w-full md:max-w-xs">
          <h1 className="text-lg font-medium">Monthly Revenue</h1>
          <p className="text-gray-500">Revenue for current month</p>
          <p className="text-3xl mt-6 font-semibold text-primary">
            {currency}{Number(data.monthlyRevenue).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

