import { useEffect, useState, useMemo } from "react"
import { Link } from "react-router-dom"
import "./ReadItem.css" 

export interface Item {
  id: number;
  name: string;
  price: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

const ReadItem = () => {
  const [data, setData] = useState<Array<Item>>([]) 
  const [searchTerm, setSearchTerm] = useState<string>("") 
  const [currentPage, setCurrentPage] = useState<number>(1) 
  const itemsPerPage = 8 

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [itemToDelete, setItemToDelete] = useState<number | null>(null)

  useEffect(() => {
    fetch("https://dashboard-i552.onrender.com/api/items", {
      method: "GET",
      headers : {
        "accept": "application/json",
        "Authorization": localStorage.getItem("token") || ""
      }
    })
    .then(res => res.json())
    .then(res => {
      setData(res) 
    })
    .catch(err => console.log(err))
  }, []) 

  const requestDelete = (id: number) => {
    setItemToDelete(id)
    setIsModalOpen(true)
  }


  const confirmDelete = () => {
    if (itemToDelete === null) return;

    fetch(`https://dashboard-i552.onrender.com/api/items/${itemToDelete}`, {
      method: "DELETE",
      headers : {
        "accept": "application/json",
        "Authorization": localStorage.getItem("token") || ""
      }
    })
    .then(res => res.json())
    .then(() => {
      setData(data.filter(item => item.id !== itemToDelete))
      const updatedDataLength = data.length - 1;
      const maxPage = Math.ceil(updatedDataLength / itemsPerPage) || 1;
      if (currentPage > maxPage) {
        setCurrentPage(maxPage);
      }
  
      setIsModalOpen(false)
      setItemToDelete(null)
    })
    .catch(err => {
      console.log(err)
      setIsModalOpen(false)
    })
  }


  const cancelDelete = () => {
    setIsModalOpen(false)
    setItemToDelete(null)
  }

  const filteredData = useMemo(() => {
    return data.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [data, searchTerm])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * itemsPerPage
    const lastPageIndex = firstPageIndex + itemsPerPage
    return filteredData.slice(firstPageIndex, lastPageIndex)
  }, [currentPage, filteredData])

  const getPaginationRange = () => {
    const totalPageNumbers = 4 
    
    if (totalPages <= totalPageNumbers + 2) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const leftSiblingIndex = Math.max(currentPage - 1, 1)
    const rightSiblingIndex = Math.min(currentPage + 1, totalPages)

    const shouldShowLeftDots = leftSiblingIndex > 2
    const shouldShowRightDots = rightSiblingIndex < totalPages - 1

    const firstPageIndex = 1
    const lastPageIndex = totalPages

    if (!shouldShowLeftDots && shouldShowRightDots) {
      let leftItemCount = 5
      let leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1)
      return [...leftRange, "...", lastPageIndex]
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      let rightItemCount = 5
      let rightRange = Array.from({ length: rightItemCount }, (_, i) => totalPages - rightItemCount + i + 1)
      return [firstPageIndex, "...", ...rightRange]
    }
    
    if (shouldShowLeftDots && shouldShowRightDots) {
      let middleRange = Array.from({ length: rightSiblingIndex - leftSiblingIndex + 1 }, (_, i) => leftSiblingIndex + i)
      return [firstPageIndex, "...", ...middleRange, "...", lastPageIndex]
    }
  }

  const paginationRange = getPaginationRange()

  return (
    <div className="products-view-container">
   
      <div className="top-search-bar">
        <div className="search-input-wrapper">
          <input 
            type="text" 
            placeholder="Search product by name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="global-search-input"
          />
          <span className="search-magnifier-icon"></span>
        </div>
      </div>

      <div className="action-header-row">
        <Link to="/dashboard/add" className="add-product-btn">
          ADD NEW PRODUCT
        </Link>
      </div>

      <div className="products-outer-frame">
        {currentTableData.length > 0 ? (
          <div className="products-grid-system">
            {currentTableData.map(item => (
              <div key={item.id} className="product-item-card">
                <div className="product-image-holder">
                  <img src={item.image_url} alt={item.name} />

                  <div className="product-card-actions">
                    <Link to={`/dashboard/edit/${item.id}`} className="card-btn-edit">Edit</Link>
                    <button onClick={() => requestDelete(item.id)} className="card-btn-delete">Delete</button>
                  </div>
                </div>
                
                <div className="product-details-content">
                  <h4 className="product-card-title">{item.name}</h4>
                  <p className="product-card-price">{item.price}$</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-products-fallback">
            <p>No products available at the moment.</p>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="custom-pagination-wrapper">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="pagination-arrow-btn"
          >
            &lsaquo;
          </button>

          {paginationRange?.map((pageNumber, index) => {
            if (pageNumber === "...") {
              return <span key={index} className="pagination-dots-span">...</span>
            }

            return (
              <button
                key={index}
                onClick={() => setCurrentPage(Number(pageNumber))}
                className={`pagination-number-btn ${currentPage === pageNumber ? "active-page" : ""}`}
              >
                {pageNumber}
              </button>
            )
          })}

          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="pagination-arrow-btn"
          >
            &rsaquo;
          </button>
        </div>
      )}


      {isModalOpen && (
        <div className="custom-modal-overlay">
          <div className="custom-modal-box">
            <h3 className="custom-modal-text">ARE YOU SURE YOU WANT TO DELETE THE PRODUCT?</h3>
            <div className="custom-modal-buttons">
              <button onClick={confirmDelete} className="modal-btn-yes">Yes</button>
              <button onClick={cancelDelete} className="modal-btn-no">No</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ReadItem