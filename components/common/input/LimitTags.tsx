// LimitTags.tsx
import * as React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

export default function LimitTags({ options, value, onChange, label, sx, className, limitTags = -1 } : any) {
  return (
    <Autocomplete
      multiple
      limitTags={limitTags}
      disableClearable={true}  //  클리어 버튼 제거!
      options={options}
      getOptionLabel={(option) => option.title}
      value={value || []}
      onChange={onChange}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      renderInput={(params) => (
        <TextField {...params} label={label} placeholder="태그선택" />
      )}
      sx={{
        '& .MuiAutocomplete-inputRoot': {
          flexWrap: 'wrap',
          overflow: 'visible',
          height: 'auto',
          minHeight: '40px',
          maxHeight: '200px',
          overflowY: 'auto',
        },
        '& .MuiAutocomplete-tag': {
          margin: '2px',
        },
        ...sx
      }}
      size="small"
      className={className}
    />
  );
}