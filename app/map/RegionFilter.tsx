import React from 'react';
import clsx from 'clsx';
import { Checkbox, FormControlLabel, FormGroup } from '@mui/material';

type RegionType = 'ALL' | 'CENTRAL' | 'SOUTHERN' | 'METROPOLITAN';

interface RegionFilterProps {
  selectedRegion: RegionType[];
  onChange: (regions: RegionType[]) => void;
  className?: string;
}

const RegionFilter: React.FC<RegionFilterProps> = ({ selectedRegion, onChange, className }) => {
  const isAll = selectedRegion.includes('ALL');

  return (
    
    <FormGroup className='flex flex-row gap-0.5'>
      <FormControlLabel
        control={
          <Checkbox 
            checked={isAll}
            onChange={(e) => {
              if (e.target.checked) {
                onChange(['ALL']);
              }
            }}
            size="small"
            sx={{ 
              transform: 'scale(0.8)',  // 80% 크기
              padding: '4px'             // 패딩도 줄이기
            }}
          />
        }
        label={<span className='text-[13px] font-bold'>전국</span>}
        sx={{
          alignItems: 'center',  // y축 중앙 정렬
          margin: 0
        }}
      />
      
      <FormControlLabel
        control={
          <Checkbox 
            checked={!isAll && selectedRegion.includes('CENTRAL')}
            onChange={(e) => {
              if (isAll) {
                onChange(['CENTRAL']);
              } else {
                const newRegions: RegionType[] = e.target.checked 
                  ? [...selectedRegion, 'CENTRAL' as RegionType]
                  : selectedRegion.filter(r => r !== 'CENTRAL');
                onChange(newRegions.length ? newRegions : ['ALL']);
              }
            }}
            size="small"
            sx={{ 
              transform: 'scale(0.8)',  // 80% 크기
              padding: '4px'             // 패딩도 줄이기
            }}
          />
        }
        label={<span className='text-[13px] font-bold'>중부</span>}
        sx={{
          alignItems: 'center',  // y축 중앙 정렬
          margin: 0
        }}
      />

      <FormControlLabel
        control={
          <Checkbox 
            checked={!isAll && selectedRegion.includes('SOUTHERN')}
            onChange={(e) => {
              if (isAll) {
                onChange(['SOUTHERN']);
              } else {
                const newRegions: RegionType[] = e.target.checked 
                  ? [...selectedRegion, 'SOUTHERN' as RegionType]
                  : selectedRegion.filter(r => r !== 'SOUTHERN');
                onChange(newRegions.length ? newRegions : ['ALL']);
              }
            }}
            size="small"
            sx={{ 
              transform: 'scale(0.8)',  // 80% 크기
              padding: '4px'             // 패딩도 줄이기
            }}
          />
        }
        label={<span className='text-[13px] font-bold'>남부</span>}
        sx={{
          alignItems: 'center',  // y축 중앙 정렬
          margin: 0
        }}
      />

      <FormControlLabel
        control={
          <Checkbox 
            checked={!isAll && selectedRegion.includes('METROPOLITAN')}
            onChange={(e) => {
              if (isAll) {
                onChange(['METROPOLITAN']);
              } else {
                const newRegions: RegionType[] = e.target.checked 
                  ? [...selectedRegion, 'METROPOLITAN' as RegionType]
                  : selectedRegion.filter(r => r !== 'METROPOLITAN');
                onChange(newRegions.length ? newRegions : ['ALL']);
              }
            }}
            size="small"
            sx={{ 
              transform: 'scale(0.8)',  // 80% 크기
              padding: '4px'             // 패딩도 줄이기
            }}
          />
        }
        label={<span className='text-[13px] font-bold'>수도권</span>}
        sx={{
          alignItems: 'center',  // y축 중앙 정렬
          margin: 0
        }}
      />
    </FormGroup>
    
  );
};

export default RegionFilter;