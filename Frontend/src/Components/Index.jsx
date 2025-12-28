import React, { useEffect, useState } from 'react'
import axios from "axios";

const Index = () => {

  const [data, setData] = useState([])

  useEffect(() => {
    handle_api()
  }, [])

  const handle_api = async () => {
    try {
      const res = await axios.get(
        'https://cloud.cricket-21.com/cricketapi/api/DataModel/ListOfCompetitions?type=json'
      )
      setData(res.data)
      console.log(res)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div>
      <nav className='px-5 py-5 bg-white shadow-xl'>
        <div className='flex justify-between items-center'>
          <h1 className='text-4xl font-bold text-blue-500'>CRICKET-21</h1>
          <input
            type="text"
            className='border-2 border-gray-300 p-2 rounded-xl'
            placeholder='search'
          />
        </div>
      </nav>

      <div className='md:w-2/3 m-auto bg-white shadow-xl mt-4'>
        <div className='bg-blue-800 px-5 py-5'>
          <h1 className='text-white text-3xl font-medium'>
            Player Impact Rating
          </h1>
        </div>

        <div className='grid grid-cols-3 gap-4 p-3'>
          {data.map(item => (
            <div key={item._id} className="card shadow-xl rounded-3xl mb-5 mt-3">
              <div className='bg-blue-400 rounded-xl py-5'>
                <h2 className='text-2xl font-medium text-white text-center'>
                  {item.Series}
                </h2>
              </div>

              <table className='w-full text-center'>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Player</th>
                    <th>Impact</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Virat</td>
                    <td>138</td>
                  </tr>
                </tbody>
              </table>

              <button className='py-3 border border-blue-600 w-full hover:cursor-pointer'>
                See More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Index
