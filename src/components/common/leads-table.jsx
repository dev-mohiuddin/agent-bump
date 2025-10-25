
import React, { useState } from 'react'

const leadsData = new Array(40).fill(0).map((_, i) => ({
  name: 'James Thornton',
  area: '90210',
  budget: '$750,000',
  type: 'Buyer',
  source: 'Blog ; Homes & Living Blog ; Urban Nest',
}))

const LeadsTable = () => {
  const itemsPerPage = 6
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(leadsData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentData = leadsData.slice(startIndex, startIndex + itemsPerPage)

  const changePage = (page) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  return (
    <div className="bg-white dark:bg-stone-900 rounded-xl shadow-sm p-6 w-full">
      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed border">
          <thead>
            <tr className="bg-color2 text-left text-sm font-semibold text-black">
              {['Leads', 'Area', 'Budget', 'Type', 'Blog Source'].map((h, i) => (
                <th key={i} className="px-4 py-3 border">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm font-medium">
            {currentData.map((item, i) => (
              <tr key={i}>
                <td className="px-4 py-3 border">{item.name}</td>
                <td className="px-4 py-3 border">{item.area}</td>
                <td className="px-4 py-3 border">{item.budget}</td>
                <td className="px-4 py-3 border">{item.type}</td>
                <td className="px-4 py-3 border">{item.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 px-2 text-sm text-muted-foreground">
        <span>
          Showing data {startIndex + 1} to {startIndex + currentData.length} of{' '}
          <span className="font-semibold text-black">1k</span> leads
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => changePage(currentPage - 1)}
            className="px-2 py-1 rounded-md bg-white border hover:bg-gray-100"
          >
            &lt;
          </button>
          {Array.from({ length: 5 }, (_, i) => {
            const page = i + 1
            return (
              <button
                key={i}
                onClick={() => changePage(page)}
                className={`px-3 py-1 rounded-md ${
                  currentPage === page
                    ? 'bg-color1 text-white'
                    : 'bg-white border hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            )
          })}
          <span className="px-2 py-1">...</span>
          <button
            onClick={() => changePage(totalPages)}
            className="px-3 py-1 rounded-md bg-white border hover:bg-gray-100"
          >
            {totalPages}
          </button>
          <button
            onClick={() => changePage(currentPage + 1)}
            className="px-2 py-1 rounded-md bg-white border hover:bg-gray-100"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  )
}

export default LeadsTable
