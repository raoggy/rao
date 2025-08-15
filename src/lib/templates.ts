export interface Template {
  id: string;
  name: string;
  description: string;
  code: string;
}

export const headerTemplates: Template[] = [
  {
    id: 'header-1',
    name: 'Simple Sticky Header',
    description: 'A clean, modern header that sticks to the top on scroll. Includes a logo slot and simple navigation.',
    code: `<header class="bg-white shadow-md sticky top-0 z-50">
  <div class="container mx-auto flex justify-between items-center p-4">
    <div class="text-xl font-bold text-gray-800">YourLogo</div>
    <nav class="space-x-4">
      <a href="#" class="text-gray-600 hover:text-blue-500">Home</a>
      <a href="#" class="text-gray-600 hover:text-blue-500">About</a>
      <a href="#" class="text-gray-600 hover:text-blue-500">Services</a>
      <a href="#" class="text-gray-600 hover:text-blue-500">Contact</a>
    </nav>
  </div>
</header>`,
  },
  {
    id: 'header-2',
    name: 'Header with CTA Button',
    description: 'A versatile header with navigation links and a prominent call-to-action button, perfect for marketing sites.',
    code: `<header class="bg-white border-b">
  <div class="container mx-auto flex justify-between items-center p-4">
    <div class="text-2xl font-bold text-gray-900">BrandName</div>
    <nav class="hidden md:flex items-center space-x-6">
      <a href="#" class="text-gray-700 hover:text-purple-600">Features</a>
      <a href="#" class="text-gray-700 hover:text-purple-600">Pricing</a>
      <a href="#" class="text-gray-700 hover:text-purple-600">Blog</a>
    </nav>
    <div class="hidden md:flex items-center space-x-4">
        <a href="#" class="text-gray-700 hover:text-purple-600">Log In</a>
        <a href="#" class="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">Sign Up</a>
    </div>
    <button class="md:hidden text-gray-700">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
    </button>
  </div>
</header>`,
  },
  {
    id: 'header-3',
    name: 'Centered Logo Header',
    description: 'A minimalist and elegant header with a centered logo that splits the navigation links.',
    code: `<header class="relative bg-white border-b border-gray-200">
    <div class="container mx-auto px-4">
        <div class="flex justify-between items-center py-4">
            <div class="w-1/3">
                <nav class="flex space-x-4">
                    <a href="#" class="text-gray-600 hover:text-gray-900">Shop</a>
                    <a href="#" class="text-gray-600 hover:text-gray-900">About</a>
                </nav>
            </div>
            <div class="w-1/3 text-center">
                <a href="#" class="text-2xl font-bold text-gray-900">CENTERED</a>
            </div>
            <div class="w-1/3 flex justify-end">
                <nav class="flex space-x-4">
                    <a href="#" class="text-gray-600 hover:text-gray-900">Account</a>
                    <a href="#" class="text-gray-600 hover:text-gray-900">Cart</a>
                </nav>
            </div>
        </div>
    </div>
</header>`,
  },
];

export const footerTemplates: Template[] = []; // Can be populated later
export const menuTemplates: Template[] = []; // Can be populated later
