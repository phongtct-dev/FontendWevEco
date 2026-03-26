/**
 * Loại bỏ các thuộc tính rỗng (string rỗng, null, undefined)
 * Sử dụng Record<string, unknown> để thay thế 'any'
 */
export const cleanParams = <T extends Record<string, unknown>>(params: T): Partial<T> => {
  // Chúng ta ép kiểu 'as Partial<T>' để TS hiểu rằng object này sẽ được lấp đầy dần
  const clean = {} as Partial<T>;

  // Sử dụng (keyof T)[] để đảm bảo type của k luôn nằm trong T
  (Object.keys(params) as (keyof T)[]).forEach((key) => {
    const value = params[key];

    // Logic lọc: loại bỏ "", null, undefined
    // Giữ lại: số 0, false, và các object/array hợp lệ
    if (value !== "" && value !== null && value !== undefined) {
      clean[key] = value;
    }
  });

  return clean;
};