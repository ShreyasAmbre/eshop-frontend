import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("Verifying...");
  const navigate = useNavigate();

  const emailVerification = async() => {
    try {
      const res = await axios.post(`http://localhost:8000/api/v1/user/verify`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if(res.data.success){
        handleSetStatus("✅ Email verified successfully");
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (error) {
      console.log(error);
      handleSetStatus("❌ Verification failed. PLease try again.")
    }
  }

  const handleSetStatus = (msg) => {
    setStatus(msg)
  }

  useEffect(() => {
    emailVerification();
  }, [token])

  return (
    <div className='relative w-full h-[760px] bg-gray-100 overflow-hidden'>
      <div className='min-h-screen flex items-center justify-center'>
        <div className='bg-white p-6 rounded-2xl shadow-md text-center w-[90%] max-w-md'>
          <h2 className='text-xl font-semibold text-gray-800'>
            { status }
          </h2>
        </div>

      </div>

    </div>
  )
}

export default VerifyEmail
