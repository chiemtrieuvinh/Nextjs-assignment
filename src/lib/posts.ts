import type { Post, PostInput } from "@/types/post";

const seedPosts: Post[] = [
  {
    id: "minimalism-never-goes-out-of-style",
    title: "Tối giản chưa bao giờ lỗi thời",
    excerpt:
      "Một hệ thống hình ảnh đơn giản có sức sống lâu dài vì luôn dành chỗ cho thông điệp quan trọng.",
    content: [
      "Thiết kế tối giản thường bị hiểu nhầm là loại bỏ mọi chi tiết trang trí. Thực tế, đó là quá trình xác định điều gì xứng đáng được chú ý và dành đủ không gian để ý tưởng ấy được hiểu đúng.",
      "Một thiết kế tối giản tốt vẫn cần nhịp điệu, tương phản và cá tính. Khi trên trang có ít thành phần hơn, typography, khoảng cách và bảng màu giới hạn càng trở nên quan trọng.",
      "Cách kiểm tra đơn giản nhất là thử bỏ bớt một thành phần. Nếu câu chuyện khó hiểu hơn, nó nên được giữ lại. Nếu trang trở nên rõ ràng hơn, thành phần đó có thể chỉ là nhiễu.",
    ],
    image: "/images/thumbs/featured/featured-1.jpg",
    category: "Thiết kế",
    tags: ["tối giản", "bố cục", "cảm hứng"],
    author: "Minh Nguyễn",
    publishedAt: "2026-07-28T08:30:00.000Z",
    format: "standard",
    featured: true,
    published: true,
  },
  {
    id: "negative-space",
    title: "Khoảng trắng giúp thiết kế tốt hơn như thế nào?",
    excerpt:
      "Khoảng trắng không hề trống rỗng. Khi được sử dụng hợp lý, nó tạo điểm nhấn và giúp giao diện phức tạp trở nên dễ chịu hơn.",
    content: [
      "Khoảng trắng tạo mối quan hệ giữa các thành phần gần nhau. Khoảng cách lớn giúp tách hai ý tưởng, trong khi khoảng cách nhỏ cho người đọc biết chúng thuộc cùng một nhóm.",
      "Hãy bắt đầu bằng thứ bậc nội dung trước khi trang trí. Khi thứ tự đọc đã rõ ràng, khoảng trắng sẽ củng cố cấu trúc mà không tạo thêm sự rối mắt.",
    ],
    image: "/images/thumbs/featured/featured-2.jpg",
    category: "Giao diện",
    tags: ["ui", "spacing", "design"],
    author: "Lan Trần",
    publishedAt: "2026-07-26T09:00:00.000Z",
    format: "standard",
    featured: true,
    published: true,
  },
  {
    id: "music-cover-inspiration",
    title: "Cảm hứng thiết kế từ những bìa album âm nhạc",
    excerpt:
      "Màu sắc, nhiếp ảnh và chữ viết biểu cảm có thể biến một khung vuông nhỏ thành ấn tượng khó quên.",
    content: [
      "Bìa album phải gợi mở cả một thế giới trước khi người nghe kịp nghe nốt nhạc đầu tiên. Chính giới hạn đó tạo ra không gian tuyệt vời cho những quyết định hình ảnh táo bạo.",
      "Những bìa album tốt nhất không giải thích mọi thứ. Chúng tạo nên cảm xúc và mời khán giả tự hoàn thiện câu chuyện.",
    ],
    image: "/images/thumbs/featured/featured-3.jpg",
    category: "Thương hiệu",
    tags: ["âm nhạc", "thương hiệu", "nghệ thuật"],
    author: "Minh Nguyễn",
    publishedAt: "2026-07-24T10:15:00.000Z",
    format: "standard",
    featured: true,
    published: true,
  },
  {
    id: "diagonal-architecture",
    title: "Tìm hình khối mới trong kiến trúc quen thuộc",
    excerpt:
      "Một bức ảnh tốt đôi khi bắt đầu từ khung cảnh rất bình thường, chỉ khác ở góc nhìn.",
    content: [
      "Kiến trúc mang đến cho người chụp những đường nét, hình khối lặp lại và ánh sáng luôn thay đổi. Lựa chọn sáng tạo nằm ở việc quyết định mối quan hệ nào nên được giữ lại trong khung hình.",
      "Hãy thử đi quanh một tòa nhà quen thuộc mà chưa vội chụp. Quan sát hình dáng của nó thay đổi trên nền trời, sau đó quay lại góc nhìn khiến bạn bất ngờ nhất.",
    ],
    image: "/images/thumbs/diagonal-building.jpg",
    category: "Nhiếp ảnh",
    tags: ["nhiếp ảnh", "kiến trúc"],
    author: "Thu Hà",
    publishedAt: "2026-07-22T07:45:00.000Z",
    format: "standard",
    published: true,
  },
  {
    id: "interfaces-with-personality",
    title: "Thêm một chút cá tính cho giao diện",
    excerpt:
      "Những chi tiết nhỏ và nhất quán giúp một giao diện thực dụng trở nên gần gũi mà vẫn dễ sử dụng.",
    content: [
      "Cá tính trong giao diện nên phục vụ mục đích của sản phẩm. Nó có thể xuất hiện trong giọng văn, hình minh họa, chuyển động hoặc đơn giản là cách chăm chút cho trạng thái trống.",
      "Hãy chọn một hoặc hai ý tưởng dễ nhận biết và lặp lại chúng một cách nhất quán. Sự tiết chế tạo cảm giác có chủ đích; quá nhiều điểm nhấn rời rạc sẽ khiến trải nghiệm thiếu tự nhiên.",
    ],
    image: "/images/thumbs/ferris-wheel.jpg",
    category: "Giao diện",
    tags: ["ui", "product", "details"],
    author: "Lan Trần",
    publishedAt: "2026-07-20T11:00:00.000Z",
    format: "standard",
    published: true,
  },
  {
    id: "sound-of-creative-work",
    title: "Nhịp điệu của công việc sáng tạo",
    excerpt:
      "Một bài audio ngắn về cách cân bằng giữa tập trung, nhìn lại và nghỉ ngơi.",
    content: [
      "Công việc sáng tạo hiếm khi xuất hiện trong một mạch liền không gián đoạn. Một nhịp làm việc ổn định giúp chúng ta dễ bắt đầu, nhận ra ý tưởng chưa tốt và quay lại với góc nhìn rõ ràng hơn.",
      "Bài viết audio này sử dụng bản nhạc mẫu được cung cấp trong template Abstract ban đầu.",
    ],
    image: "/images/thumbs/concert.jpg",
    category: "Âm nhạc",
    tags: ["âm nhạc", "quy trình", "audio"],
    author: "Tuấn Anh",
    publishedAt: "2026-07-18T13:20:00.000Z",
    format: "audio",
    published: true,
  },
  {
    id: "photography-improves-design",
    title: "Nhiếp ảnh có thể cải thiện tư duy thiết kế",
    excerpt:
      "Học cách đóng khung một cảnh vật cũng là rèn luyện về thứ bậc, cân bằng và biên tập hình ảnh.",
    content: [
      "Nhiếp ảnh dạy chúng ta làm việc với những gì đang có. Bạn không thể di chuyển mặt trời, nhưng có thể chờ đợi, thay đổi góc nhìn và quyết định điều gì nên nằm ngoài khung hình.",
      "Những thói quen đó áp dụng trực tiếp vào thiết kế đồ họa. Mỗi bố cục là một khung hình, và mỗi khung hình là quyết định về điều khán giả nhìn thấy đầu tiên.",
    ],
    image: "/images/thumbs/shutterbug.jpg",
    category: "Nhiếp ảnh",
    tags: ["nhiếp ảnh", "thiết kế đồ họa"],
    author: "Thu Hà",
    publishedAt: "2026-07-15T08:10:00.000Z",
    format: "standard",
    published: true,
  },
  {
    id: "workspace-design-trends",
    title: "Gợi ý thiết kế góc làm việc dễ chịu",
    excerpt:
      "Một vài gợi ý đơn giản để góc làm việc trở thành nơi bạn muốn quay lại mỗi ngày.",
    content: [
      "Góc làm việc hữu ích nhất không nhất thiết phải là nơi lên hình đẹp nhất. Nó nên giúp các thao tác thường xuyên trở nên thuận tiện và đủ linh hoạt khi công việc thay đổi.",
      "Ánh sáng tốt, một chiếc ghế thoải mái và mặt bàn gọn gàng thường quan trọng hơn một danh sách dài phụ kiện.",
    ],
    image: "/images/thumbs/gallery/work1.jpg",
    category: "Cảm hứng",
    tags: ["góc làm việc", "bộ ảnh", "ý tưởng"],
    author: "Lan Trần",
    publishedAt: "2026-07-12T15:30:00.000Z",
    format: "gallery",
    published: true,
  },
  {
    id: "patterns-everywhere",
    title: "Những quy luật nhỏ ở khắp mọi nơi",
    excerpt:
      "Hình khối lặp lại có thể tạo nên trật tự, bất ngờ và chiều sâu khi được sử dụng có mục đích.",
    content: [
      "Quy luật giúp người xem dự đoán điều gì sẽ xuất hiện tiếp theo. Phá vỡ dự đoán ấy ở đúng một điểm sẽ tạo nhấn mạnh mà không cần thêm ngôn ngữ hình ảnh mới.",
      "Hãy tìm những quy luật trong đường phố, công cụ và thói quen hằng ngày. Một hệ thống thiết kế hữu ích thường bắt đầu từ quan sát thay vì phát minh.",
    ],
    image: "/images/thumbs/diagonal-pattern.jpg",
    category: "Thiết kế",
    tags: ["quy luật", "hệ thống"],
    author: "Tuấn Anh",
    publishedAt: "2026-07-09T06:00:00.000Z",
    format: "standard",
    published: true,
  },
  {
    id: "rocket-brand-systems",
    title: "10 nguyên tắc cho một hệ thống thương hiệu rõ ràng",
    excerpt:
      "Danh sách thực tế giúp hình ảnh thương hiệu luôn dễ nhận biết trong nhiều bối cảnh.",
    content: [
      "Một hệ thống thương hiệu cần đủ nguyên tắc để luôn được nhận biết, đồng thời đủ linh hoạt để xử lý những tình huống người thiết kế chưa thể dự đoán.",
      "Hãy ghi lại lý do phía sau mỗi quy tắc. Người tiếp tục phát triển hệ thống sẽ đưa ra quyết định tốt hơn khi hiểu được ý đồ, thay vì chỉ biết các con số.",
    ],
    image: "/images/thumbs/usaf-rocket.jpg",
    category: "Thương hiệu",
    tags: ["thương hiệu", "hệ thống"],
    author: "Minh Nguyễn",
    publishedAt: "2026-07-05T12:00:00.000Z",
    format: "video",
    published: false,
  },
];

declare global {
  var abstractPosts: Post[] | undefined;
}

const store = globalThis.abstractPosts ?? seedPosts.map((post) => ({ ...post }));
globalThis.abstractPosts = store;

export async function getPosts(options?: {
  includeDrafts?: boolean;
  category?: string;
  query?: string;
}) {
  const query = options?.query?.trim().toLowerCase();
  const category = options?.category?.trim().toLowerCase();

  return store
    .filter((post) => options?.includeDrafts || post.published)
    .filter((post) => !category || post.category.toLowerCase() === category)
    .filter(
      (post) =>
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query),
    )
    .toSorted(
      (first, second) =>
        new Date(second.publishedAt).getTime() -
        new Date(first.publishedAt).getTime(),
    );
}

export async function getPost(id: string) {
  return store.find((post) => post.id === id);
}

export async function createPost(input: PostInput) {
  const baseId = toSlug(input.title) || `post-${Date.now()}`;
  const id = store.some((post) => post.id === baseId)
    ? `${baseId}-${Date.now()}`
    : baseId;

  const post: Post = {
    id,
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    content: input.content?.length ? input.content : [input.excerpt.trim()],
    image: input.image || "/images/thumbs/diagonal-building.jpg",
    category: input.category.trim(),
    tags: input.tags ?? [toSlug(input.category)],
    author: input.author.trim(),
    publishedAt: new Date().toISOString(),
    format: input.format,
    featured: input.featured ?? false,
    published: input.published ?? false,
  };

  store.unshift(post);
  return post;
}

export async function updatePost(id: string, input: Partial<PostInput>) {
  const index = store.findIndex((post) => post.id === id);
  if (index === -1) return undefined;

  store[index] = {
    ...store[index],
    ...input,
    id,
    title: input.title?.trim() || store[index].title,
    excerpt: input.excerpt?.trim() || store[index].excerpt,
    category: input.category?.trim() || store[index].category,
    author: input.author?.trim() || store[index].author,
  };

  return store[index];
}

export async function deletePost(id: string) {
  const index = store.findIndex((post) => post.id === id);
  if (index === -1) return false;
  store.splice(index, 1);
  return true;
}

export async function getCategories() {
  return [...new Set(store.filter((post) => post.published).map((post) => post.category))].sort();
}

export function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
