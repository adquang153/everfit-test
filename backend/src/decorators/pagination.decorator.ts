import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { DEFAULT_PAGINATE } from 'src/common/constants/paginate';
import { IPaginateDecorator } from 'src/common/interfaces/pagination.interface';

export const Pagination = createParamDecorator(
  (_, ctx: ExecutionContext): IPaginateDecorator => {
    const req = ctx.switchToHttp();
    let { page = DEFAULT_PAGINATE.page, size = DEFAULT_PAGINATE.size } =
      req.getRequest().query ?? DEFAULT_PAGINATE;

    if (page <= 0) {
      page = DEFAULT_PAGINATE.page;
    }
    if (size <= 0) {
      size = DEFAULT_PAGINATE.size;
    }

    const offset = (page - 1) * size;

    return { page, offset, size };
  },
);
