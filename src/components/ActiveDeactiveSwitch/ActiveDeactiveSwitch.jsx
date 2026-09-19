import React, { useState } from 'react';
import { FormControlLabel, Switch, CircularProgress } from '@mui/material';
import axiosClient from '../../axios-client';

function ActiveDeactiveSwitch({ id, apiUrl, status, onStatusChange, label = 'Update', modal = '' }) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    if (loading) return;

    let newStatus = '';
    if (modal == 'blog') {
      newStatus = status === 'published' ? 'draft' : 'published';
    } else {
      newStatus = status === 'active' ? 'inactive' : 'active';
    }

    setLoading(true);
    try {
      const { data } = await axiosClient.put(`${apiUrl}/${id}`, { status: newStatus });
      if (onStatusChange) {
        onStatusChange(data);
      }
    } catch (err) {
      console.error('Failed to update status:', err);
      if (onStatusChange) {
        onStatusChange({
          success: false,
          message:
            err?.response?.data?.message ||
            'Failed to update status. Please try again.',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormControlLabel
      sx={{ display: 'block' }}
      control={
        loading ? (
          <CircularProgress size={20} sx={{ margin: '9px 12px' }} />
        ) : (
          <Switch
            onChange={handleToggle}
            checked={modal == 'blog' ? status === 'published' : status === 'active'}
            name="loading"
            color="primary"
          />
        )
      }
      label={label}
    />
  );
}

export default ActiveDeactiveSwitch;