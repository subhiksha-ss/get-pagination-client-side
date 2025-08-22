
export default function Pagination({ currentPage, totalPages, prevClick, nextClick }) {

  
  return (
    <>
      <div className="pagination-container">
        
        <button 
        className="Previous Button" 
        onClick={prevClick}
         disabled={currentPage === 1}>
          
          Prev
        </button>


        <div>Page {currentPage} of {totalPages}</div>


        <button 
        className="Next Button" 
        onClick={nextClick}
         disabled={currentPage === totalPages}>
          Next
        </button>
       
        
      </div>
    </>
  );
}


