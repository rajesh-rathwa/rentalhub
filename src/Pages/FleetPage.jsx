import React, { useState } from 'react'
import Hero from '../Components/Hero.jsx'
import Fleet from '../Components/Fleet.jsx'
import SearchFilter from '../Components/SearchFilter.jsx'

const FleetPage = () => {
  const [filters, setFilters] = useState({});

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <>
        <Hero 
          title="Our Fleet" 
          subtitle="Explore our premium selection of vehicles - from economy to luxury, we have the perfect ride for your needs"
        />
        <SearchFilter onFilter={handleFilter} />
        <Fleet filters={filters} />
    </>
  )
}

export default FleetPage