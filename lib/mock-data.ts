import { Hotel } from './types';

export const mockHotels: Hotel[] = [
  {
    id: '1',
    name: 'Vinpearl Landmark 81 Autograph Collection',
    location: '208 Nguyễn Hữu Cảnh, Bình Thạnh',
    district: 'Bình Thạnh',
    city: 'Hồ Chí Minh',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop'
    ],
    priceFrom: 4500000,
    priceTo: 25000000,
    rating: 4.8,
    reviewCount: 2341,
    reviews: [
      { id: '1', userName: 'Minh Anh', rating: 5, comment: 'View tuyệt đẹp từ tầng cao, dịch vụ chuyên nghiệp!', date: '2024-03-15' },
      { id: '2', userName: 'Hoàng Nam', rating: 4.5, comment: 'Phòng rộng rãi, sạch sẽ. Nhân viên thân thiện.', date: '2024-03-10' },
      { id: '3', userName: 'Thu Hà', rating: 5, comment: 'Trải nghiệm 5 sao đúng nghĩa!', date: '2024-03-08' }
    ],
    amenities: ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'bar', 'roomService', 'parking', 'airConditioning'],
    nearbyPlaces: [
      { name: 'Landmark 81', distance: '0 km', type: 'attraction' },
      { name: 'Sài Gòn Pearl', distance: '0.5 km', type: 'shopping' },
      { name: 'Ga Sài Gòn', distance: '3 km', type: 'transport' }
    ],
    propertyType: 'hotel',
    description: 'Khách sạn 5 sao cao cấp tại tòa nhà cao nhất Việt Nam với tầm nhìn 360 độ ra toàn thành phố.',
    isAvailable: true,
    rooms: [
      { id: 'r1', name: 'Deluxe Room', price: 4500000, maxGuests: 2, amenities: ['wifi', 'tv', 'minibar'], images: [], isAvailable: true },
      { id: 'r2', name: 'Premium Suite', price: 8500000, maxGuests: 3, amenities: ['wifi', 'tv', 'minibar', 'balcony'], images: [], isAvailable: true }
    ]
  },
  {
    id: '2',
    name: 'InterContinental Danang Sun Peninsula',
    location: 'Bãi Bắc, Bán đảo Sơn Trà',
    district: 'Sơn Trà',
    city: 'Đà Nẵng',
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&h=600&fit=crop'
    ],
    priceFrom: 12000000,
    priceTo: 85000000,
    rating: 4.9,
    reviewCount: 1876,
    reviews: [
      { id: '1', userName: 'Phương Linh', rating: 5, comment: 'Resort đẹp nhất tôi từng ở, thiên đường nghỉ dưỡng!', date: '2024-03-12' },
      { id: '2', userName: 'Việt Anh', rating: 5, comment: 'Kiến trúc độc đáo, bãi biển riêng tuyệt vời.', date: '2024-03-05' }
    ],
    amenities: ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'bar', 'roomService', 'parking', 'oceanView', 'petFriendly'],
    nearbyPlaces: [
      { name: 'Bãi biển riêng', distance: '0 km', type: 'attraction' },
      { name: 'Bán đảo Sơn Trà', distance: '0 km', type: 'attraction' },
      { name: 'Sân bay Đà Nẵng', distance: '15 km', type: 'transport' }
    ],
    propertyType: 'resort',
    description: 'Resort 5 sao hàng đầu thế giới với thiết kế độc đáo, hòa mình vào thiên nhiên bán đảo Sơn Trà.',
    isAvailable: true,
    rooms: [
      { id: 'r1', name: 'Classic Room', price: 12000000, maxGuests: 2, amenities: ['wifi', 'oceanView'], images: [], isAvailable: true },
      { id: 'r2', name: 'Penthouse Suite', price: 85000000, maxGuests: 4, amenities: ['wifi', 'oceanView', 'pool'], images: [], isAvailable: false }
    ]
  },
  {
    id: '3',
    name: 'The Anam Cam Ranh',
    location: 'Long Beach, Cam Ranh',
    district: 'Cam Ranh',
    city: 'Khánh Hòa',
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&h=600&fit=crop'
    ],
    priceFrom: 6800000,
    priceTo: 45000000,
    rating: 4.7,
    reviewCount: 1234,
    reviews: [
      { id: '1', userName: 'Thanh Tùng', rating: 5, comment: 'Phong cách Đông Dương cổ điển, rất ấn tượng!', date: '2024-03-14' },
      { id: '2', userName: 'Ngọc Mai', rating: 4.5, comment: 'Bãi biển đẹp, đồ ăn ngon. Sẽ quay lại!', date: '2024-03-09' }
    ],
    amenities: ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'bar', 'parking', 'oceanView', 'breakfast'],
    nearbyPlaces: [
      { name: 'Sân bay Cam Ranh', distance: '5 km', type: 'transport' },
      { name: 'Vinpearl Land', distance: '20 km', type: 'attraction' },
      { name: 'Nha Trang', distance: '30 km', type: 'attraction' }
    ],
    propertyType: 'resort',
    description: 'Resort phong cách Đông Dương với bãi biển riêng dài 300m và kiến trúc độc đáo.',
    isAvailable: true,
    rooms: []
  },
  {
    id: '4',
    name: 'Sofitel Legend Metropole Hanoi',
    location: '15 Ngô Quyền, Hoàn Kiếm',
    district: 'Hoàn Kiếm',
    city: 'Hà Nội',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop'
    ],
    priceFrom: 8500000,
    priceTo: 55000000,
    rating: 4.9,
    reviewCount: 3456,
    reviews: [
      { id: '1', userName: 'Đức Minh', rating: 5, comment: 'Khách sạn lịch sử, sang trọng bậc nhất Hà Nội!', date: '2024-03-13' },
      { id: '2', userName: 'Hải Yến', rating: 5, comment: 'Vị trí trung tâm, dịch vụ hoàn hảo.', date: '2024-03-07' }
    ],
    amenities: ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'bar', 'roomService', 'parking', 'cityView'],
    nearbyPlaces: [
      { name: 'Hồ Hoàn Kiếm', distance: '0.3 km', type: 'attraction' },
      { name: 'Nhà hát Lớn', distance: '0.1 km', type: 'attraction' },
      { name: 'Phố cổ Hà Nội', distance: '0.5 km', type: 'shopping' }
    ],
    propertyType: 'hotel',
    description: 'Khách sạn di sản lịch sử từ năm 1901, biểu tượng của sự sang trọng Pháp tại Hà Nội.',
    isAvailable: true,
    rooms: []
  },
  {
    id: '5',
    name: 'Mia Resort Nha Trang',
    location: 'Bãi Đông, Cam Hải Đông',
    district: 'Cam Lâm',
    city: 'Khánh Hòa',
    images: [
      'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=600&fit=crop'
    ],
    priceFrom: 3200000,
    priceTo: 18000000,
    rating: 4.6,
    reviewCount: 987,
    reviews: [
      { id: '1', userName: 'Lan Anh', rating: 4.5, comment: 'Yên tĩnh, view biển đẹp, phù hợp nghỉ dưỡng.', date: '2024-03-11' },
      { id: '2', userName: 'Quốc Bảo', rating: 5, comment: 'Resort boutique tuyệt vời!', date: '2024-03-06' }
    ],
    amenities: ['wifi', 'pool', 'spa', 'restaurant', 'parking', 'oceanView', 'breakfast', 'gym'],
    nearbyPlaces: [
      { name: 'Bãi biển Bãi Dài', distance: '0 km', type: 'attraction' },
      { name: 'Sân bay Cam Ranh', distance: '10 km', type: 'transport' }
    ],
    propertyType: 'resort',
    description: 'Resort boutique yên tĩnh với bãi biển riêng và thiết kế hiện đại.',
    isAvailable: false,
    rooms: []
  },
  {
    id: '6',
    name: 'Little Hoi An Homestay',
    location: '25 Lê Lợi, Minh An',
    district: 'Hội An',
    city: 'Quảng Nam',
    images: [
      'https://images.unsplash.com/photo-1559599746-8823b38544c6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop'
    ],
    priceFrom: 450000,
    priceTo: 1200000,
    rating: 4.5,
    reviewCount: 567,
    reviews: [
      { id: '1', userName: 'Thảo My', rating: 5, comment: 'Chủ nhà thân thiện, vị trí trung tâm phố cổ!', date: '2024-03-10' },
      { id: '2', userName: 'David', rating: 4.5, comment: 'Authentic experience, great location.', date: '2024-03-04' }
    ],
    amenities: ['wifi', 'airConditioning', 'breakfast', 'laundry', 'petFriendly'],
    nearbyPlaces: [
      { name: 'Chùa Cầu', distance: '0.2 km', type: 'attraction' },
      { name: 'Chợ Hội An', distance: '0.3 km', type: 'shopping' },
      { name: 'Bãi biển An Bàng', distance: '4 km', type: 'attraction' }
    ],
    propertyType: 'homestay',
    description: 'Homestay ấm cúng giữa lòng phố cổ Hội An, trải nghiệm văn hóa địa phương.',
    isAvailable: true,
    rooms: []
  },
  {
    id: '7',
    name: 'Reverie Saigon',
    location: '22-36 Nguyễn Huệ, Quận 1',
    district: 'Quận 1',
    city: 'Hồ Chí Minh',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop'
    ],
    priceFrom: 9500000,
    priceTo: 65000000,
    rating: 4.8,
    reviewCount: 1543,
    reviews: [
      { id: '1', userName: 'Bích Ngọc', rating: 5, comment: 'Xa hoa nhất Sài Gòn, không gian Ý tuyệt đẹp!', date: '2024-03-14' },
      { id: '2', userName: 'James', rating: 5, comment: 'Best hotel in Vietnam, incredible design.', date: '2024-03-08' }
    ],
    amenities: ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'bar', 'roomService', 'parking', 'cityView', 'elevator'],
    nearbyPlaces: [
      { name: 'Phố đi bộ Nguyễn Huệ', distance: '0 km', type: 'attraction' },
      { name: 'Chợ Bến Thành', distance: '0.5 km', type: 'shopping' },
      { name: 'Nhà hát Thành phố', distance: '0.3 km', type: 'attraction' }
    ],
    propertyType: 'hotel',
    description: 'Khách sạn siêu sang phong cách Italy với nội thất xa hoa nhập khẩu từ châu Âu.',
    isAvailable: true,
    rooms: []
  },
  {
    id: '8',
    name: 'Fusion Suites Vung Tau',
    location: '2 Trương Công Định, Vũng Tàu',
    district: 'Vũng Tàu',
    city: 'Bà Rịa - Vũng Tàu',
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&h=600&fit=crop'
    ],
    priceFrom: 1800000,
    priceTo: 5500000,
    rating: 4.4,
    reviewCount: 876,
    reviews: [
      { id: '1', userName: 'Hồng Nhung', rating: 4.5, comment: 'Spa miễn phí mỗi ngày, quá tuyệt!', date: '2024-03-12' },
      { id: '2', userName: 'Văn Hùng', rating: 4, comment: 'View biển đẹp, gần bãi tắm.', date: '2024-03-05' }
    ],
    amenities: ['wifi', 'pool', 'spa', 'restaurant', 'parking', 'oceanView', 'gym', 'breakfast'],
    nearbyPlaces: [
      { name: 'Bãi Sau', distance: '0.2 km', type: 'attraction' },
      { name: 'Tượng Chúa Kitô', distance: '2 km', type: 'attraction' },
      { name: 'Chợ Vũng Tàu', distance: '1 km', type: 'shopping' }
    ],
    propertyType: 'hotel',
    description: 'Khách sạn với concept wellness, spa miễn phí hàng ngày cho mọi khách.',
    isAvailable: true,
    rooms: []
  },
  {
    id: '9',
    name: 'Sapa Jade Hill Resort',
    location: 'Thôn Hòa Sử Pán, Sapa',
    district: 'Sapa',
    city: 'Lào Cai',
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&h=600&fit=crop'
    ],
    priceFrom: 2400000,
    priceTo: 12000000,
    rating: 4.3,
    reviewCount: 654,
    reviews: [
      { id: '1', userName: 'Minh Châu', rating: 4.5, comment: 'View ruộng bậc thang tuyệt đẹp!', date: '2024-03-11' },
      { id: '2', userName: 'Tuấn Kiệt', rating: 4, comment: 'Không gian yên bình, xa thành phố ồn ào.', date: '2024-03-03' }
    ],
    amenities: ['wifi', 'restaurant', 'parking', 'cityView', 'breakfast', 'spa', 'balcony'],
    nearbyPlaces: [
      { name: 'Ruộng bậc thang', distance: '0 km', type: 'attraction' },
      { name: 'Bản Cát Cát', distance: '3 km', type: 'attraction' },
      { name: 'Đỉnh Fansipan', distance: '9 km', type: 'attraction' }
    ],
    propertyType: 'resort',
    description: 'Resort giữa núi rừng Sapa với view ruộng bậc thang và thung lũng Mường Hoa.',
    isAvailable: true,
    rooms: []
  },
  {
    id: '10',
    name: 'Dalat Palace Heritage Hotel',
    location: '2 Trần Phú, Đà Lạt',
    district: 'Đà Lạt',
    city: 'Lâm Đồng',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop'
    ],
    priceFrom: 3800000,
    priceTo: 22000000,
    rating: 4.6,
    reviewCount: 1123,
    reviews: [
      { id: '1', userName: 'Thu Thủy', rating: 5, comment: 'Khách sạn cổ kính, không gian hoài niệm!', date: '2024-03-13' },
      { id: '2', userName: 'Đình Phong', rating: 4.5, comment: 'View hồ Xuân Hương tuyệt vời.', date: '2024-03-06' }
    ],
    amenities: ['wifi', 'restaurant', 'bar', 'parking', 'cityView', 'roomService', 'gym'],
    nearbyPlaces: [
      { name: 'Hồ Xuân Hương', distance: '0.1 km', type: 'attraction' },
      { name: 'Chợ Đà Lạt', distance: '0.5 km', type: 'shopping' },
      { name: 'Dinh Bảo Đại', distance: '2 km', type: 'attraction' }
    ],
    propertyType: 'hotel',
    description: 'Khách sạn di sản lịch sử từ thời Pháp thuộc với kiến trúc cổ điển độc đáo.',
    isAvailable: true,
    rooms: []
  },
  {
    id: '11',
    name: 'Eco Green Saigon Apartment',
    location: '36 Nguyễn Văn Linh, Quận 7',
    district: 'Quận 7',
    city: 'Hồ Chí Minh',
    images: [
      'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=600&fit=crop'
    ],
    priceFrom: 850000,
    priceTo: 2500000,
    rating: 4.2,
    reviewCount: 432,
    reviews: [
      { id: '1', userName: 'Khánh Linh', rating: 4, comment: 'Căn hộ đầy đủ tiện nghi, giá hợp lý.', date: '2024-03-10' },
      { id: '2', userName: 'Công Minh', rating: 4.5, comment: 'View thành phố đẹp, gần Phú Mỹ Hưng.', date: '2024-03-02' }
    ],
    amenities: ['wifi', 'pool', 'gym', 'parking', 'kitchen', 'airConditioning', 'elevator', 'cityView'],
    nearbyPlaces: [
      { name: 'Crescent Mall', distance: '1 km', type: 'shopping' },
      { name: 'SC VivoCity', distance: '1.5 km', type: 'shopping' },
      { name: 'Công viên Phú Mỹ Hưng', distance: '0.8 km', type: 'attraction' }
    ],
    propertyType: 'apartment',
    description: 'Căn hộ dịch vụ hiện đại trong khu đô thị xanh với đầy đủ tiện nghi.',
    isAvailable: true,
    rooms: []
  },
  {
    id: '12',
    name: 'Sky Garden Penthouse',
    location: '18 Trần Hưng Đạo, Hoàn Kiếm',
    district: 'Hoàn Kiếm',
    city: 'Hà Nội',
    images: [
      'https://images.unsplash.com/photo-1559599746-8823b38544c6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop'
    ],
    priceFrom: 15000000,
    priceTo: 35000000,
    rating: 4.7,
    reviewCount: 234,
    reviews: [
      { id: '1', userName: 'Hoàng Anh', rating: 5, comment: 'Penthouse sang trọng, sân thượng view cả Hà Nội!', date: '2024-03-14' },
      { id: '2', userName: 'Mỹ Duyên', rating: 4.5, comment: 'Không gian riêng tư, nội thất cao cấp.', date: '2024-03-07' }
    ],
    amenities: ['wifi', 'kitchen', 'cityView', 'balcony', 'airConditioning', 'tv', 'minibar', 'safe'],
    nearbyPlaces: [
      { name: 'Hồ Hoàn Kiếm', distance: '0.5 km', type: 'attraction' },
      { name: 'Phố cổ Hà Nội', distance: '0.3 km', type: 'shopping' },
      { name: 'Nhà hát Lớn', distance: '0.4 km', type: 'attraction' }
    ],
    propertyType: 'penthouse',
    description: 'Penthouse sang trọng với sân thượng riêng nhìn ra toàn cảnh Hà Nội cổ kính.',
    isAvailable: true,
    rooms: []
  }
];

export const cities = [
  'Hồ Chí Minh',
  'Hà Nội',
  'Đà Nẵng',
  'Nha Trang',
  'Phú Quốc',
  'Hội An',
  'Đà Lạt',
  'Sapa',
  'Huế',
  'Vũng Tàu',
  'Quy Nhơn',
  'Phan Thiết'
];
