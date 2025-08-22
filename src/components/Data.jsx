import { useState, useEffect } from "react";
import axios from "axios";
import DataTable from "react-data-table-component";
import Pagination from "./Pagination";


function FetchData() {
  const [data, setData] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const limit = 5;
  

  useEffect(() => {
    const fetchData = async () => 
      {

      try 
      {
        const response = await axios.get(`http://localhost:5000/products?page=${currentPage}&limit=${limit}`);
        setData(response.data.products);
        setTotalPages(response.data.totalPages);
        setTotalRecords(response.data.totalProducts);
      } 
      catch (error)
       {
        console.log(error);
      }
    };

    fetchData();

  }, [currentPage, limit]);

  console.log(data);


  const columns = [
    {
      name: "name",
      selector: (dataName) => dataName.name,
    },
    {
      name: "price",
      selector: (dataName) => dataName.price,
    },
  ];


  function prevClick() 
  {
     
    console.log("Previous");
    if (currentPage > 1) 
      {
      setCurrentPage(currentPage - 1);
    }

  }

  function nextClick()
   {

    console.log("Next");
    if (currentPage < totalPages) 
      {
      setCurrentPage(currentPage + 1);
    }
  }


  return (
    <>
      <h1 className="Header-1">User Details list fetch from Database</h1>
      <h2 className=" header-2">Total Page {totalPages}</h2>
      <h3 className="header-3">Total Record {totalRecords}</h3>
      <DataTable className="table" columns={columns} data={data} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        prevClick={prevClick}
        nextClick={nextClick}
      />
    </>
  );
}


export default FetchData;

