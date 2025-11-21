import { AxiosHeaders } from 'axios';


import { btob } from './btob';
import { control } from './control';
import { customers } from './customers'
import { reserves } from './reserves';
import { runoilCars } from './runoilCars';
import { products } from './products';

export interface BaseResDto {
  data: unknown;
  message: string;
  status: string;
  headers: AxiosHeaders;
}

export type TPaginationRes = {
  countPerPage: number;
  totalCount: number;
  currentPage: number;
};

export interface PaginationQueries {
  countPerPage: number;
  currentPage: number;
}

export const APIS = {btob, control, customers, reserves, runoilCars, products};
