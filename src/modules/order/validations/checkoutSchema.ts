import * as Yup from 'yup';

export const checkoutSchema = Yup.object().shape({
  fullName: Yup.string().required('Họ tên là bắt buộc'),
  phone: Yup.string()
    // Sửa Regex: Loại bỏ escape dư thừa và tối ưu logic
    .matches(/^(0|84|\+84)(3|5|7|8|9|1[2689])([0-9]{8})$/, 'Số điện thoại không hợp lệ')
    .required('Số điện thoại là bắt buộc'),
  shippingAddress: Yup.string().required('Địa chỉ giao hàng là bắt buộc'),
  // Khớp với Enum PaymentMethod trong Backend (COD, ONLINE)
  paymentMethod: Yup.string().oneOf(['COD', 'ONLINE'], 'Phương thức thanh toán không hợp lệ').required(),
  voucherCode: Yup.string().optional(),
});