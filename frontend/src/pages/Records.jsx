import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FilterMatrix from '../components/forms/FilterMatrix';
import { useApi } from '../context/ApiContext';

export default function Records() {
  const [records, setRecords] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const { apiFetch } = useApi();

  useEffect(() => {
    loadRecords();
  }, [filters]);

  const loadRecords = async () => {
    setLoading(true);
    try {
      const data = await apiFetch('/traffic/all?page=0&size=10');
      setRecords(data?.content || []);
    } catch (error) {
      console.error('Load records failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
    loadRecords();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="cyber-panel p-8">
        <h1 className="glitch-text text-4xl font-cyber uppercase tracking-widest text-neon-cyan mb-4" data-text="RECORDS TERMINAL">
          RECORDS TERMINAL
        </h1>
        <FilterMatrix 
          filters={filters} 
          onFiltersChange={handleFiltersChange}
          onClear={clearFilters}
        />
      </div>
      
      {/* Records table/grid to be implemented */}
      <div className="cyber-panel p-8">
        {loading ? (
          <div>Loading records...</div>
        ) : (
          <div>Records: {records.length}</div>
        )}
      </div>
    </motion.div>
  );
}

