export interface GenerateFixParams {
  prompt?: string;
  code: string;
  intent: 'Fix Header' | 'Fix Footer' | 'Build Nav Menu' | 'Unknown';
}

export interface AIFix {
  fixedCode: string;
  testChecklist: string[];
}

const MOCK_FIXED_HEADER = `<header class="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
  <div class="container mx-auto flex justify-between items-center p-4">
    <div class="text-xl font-bold text-gray-800 dark:text-white">Logo</div>
    <nav class="hidden md:flex space-x-4">
      <a href="#" class="text-gray-600 dark:text-gray-300 hover:text-blue-500">Home</a>
      <a href="#" class="text-gray-600 dark:text-gray-300 hover:text-blue-500">About</a>
      <a href="#" class="text-gray-600 dark:text-gray-300 hover:text-blue-500">Contact</a>
    </nav>
    <button class="md:hidden text-gray-600 dark:text-gray-300">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-8 6h8" />
      </svg>
    </button>
  </div>
</header>`;

const MOCK_HEADER_CHECKLIST = [
  'Does the header look correct on desktop, tablet, and mobile?',
  'Do hover and focus states work on links/buttons?',
  'Is the color contrast accessible?',
  'Does the sticky behavior work as expected on scroll?',
];

const MOCK_FIXED_FOOTER = `<footer class="bg-gray-800 text-white">
  <div class="container mx-auto py-8 px-4">
    <div class="flex flex-wrap justify-between">
      <div class="w-full md:w-1/3 mb-6 md:mb-0">
        <h3 class="text-xl font-bold mb-2">About Us</h3>
        <p class="text-gray-400">Making the web easier, one component at a time.</p>
      </div>
      <div class="w-full md:w-1/3 mb-6 md:mb-0">
        <h3 class="text-xl font-bold mb-2">Quick Links</h3>
        <ul class="text-gray-400">
          <li><a href="#" class="hover:text-white">Home</a></li>
          <li><a href="#" class="hover:text-white">Privacy Policy</a></li>
          <li><a href="#" class="hover:text-white">Contact</a></li>
        </ul>
      </div>
      <div class="w-full md:w-1/3">
        <h3 class="text-xl font-bold mb-2">Follow Us</h3>
        <div class="flex space-x-4">
          <a href="#" class="text-gray-400 hover:text-white">Twitter</a>
          <a href="#" class="text-gray-400 hover:text-white">GitHub</a>
        </div>
      </div>
    </div>
    <div class="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500">
      &copy; 2024 Your Company. All rights reserved.
    </div>
  </div>
</footer>`;

const MOCK_FOOTER_CHECKLIST = [
    'Does the footer appear correctly at the bottom of the page?',
    'Are the links working correctly?',
    'Is the copyright year up to date?',
    'How does it look on mobile devices?',
];

const MOCK_NAV_MENU = `<nav class="bg-blue-600 p-4">
  <div class="container mx-auto flex justify-between items-center">
    <a href="#" class="text-white text-2xl font-bold">MyApp</a>
    <div class="hidden md:flex items-center space-x-4">
      <a href="#" class="text-white hover:text-blue-200">Profile</a>
      <a href="#" class="text-white hover:text-blue-200">Settings</a>
      <a href="#" class="bg-white text-blue-600 px-4 py-2 rounded-full hover:bg-blue-100">Sign Out</a>
    </div>
    <button class="md:hidden text-white">
      <!-- Mobile menu icon -->
    </button>
  </div>
</nav>`;

const MOCK_NAV_MENU_CHECKLIST = [
    'Does the menu expand correctly on mobile?',
    'Are all navigation links present and correct?',
    'Does the active link highlighting work?',
    'Is the menu fully keyboard-navigable?',
];


export const generateFix = async (params: GenerateFixParams): Promise<AIFix> => {
  // Simulate network delay to mimic a real API call
  await new Promise(resolve => setTimeout(resolve, 1200));

  switch (params.intent) {
    case 'Fix Header':
      return {
        fixedCode: MOCK_FIXED_HEADER,
        testChecklist: MOCK_HEADER_CHECKLIST,
      };
    case 'Fix Footer':
        return {
            fixedCode: MOCK_FIXED_FOOTER,
            testChecklist: MOCK_FOOTER_CHECKLIST,
        };
    case 'Build Nav Menu':
        return {
            fixedCode: MOCK_NAV_MENU,
            testChecklist: MOCK_NAV_MENU_CHECKLIST,
        };
    default:
      return {
        fixedCode: `// Sorry, I can't handle the intent: ${params.intent}.\n// Please choose one of the available options.`,
        testChecklist: ['No fix was generated. Please select an intent like "Fix Header".'],
      };
  }
};
