import { IPaginateDecorator } from 'src/common/interfaces/pagination.interface';

export class PaginateUtil {
  public static parsePaginate = (
    data: any,
    total: number,
    pagination: IPaginateDecorator,
  ) => {
    const { offset, ...newPaginate } = pagination;
    return {
      data,
      paginate: { ...newPaginate, total },
    };
  };
}
