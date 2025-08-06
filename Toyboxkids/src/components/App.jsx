import React from 'react';
import HomepagePromo from './Homepagepromo.jsx'; // Import the HomepagePromo component
import NavigationMenu from './NavigationMenu.jsx'; // Import the NavigationMenu component
import HeroSection from './HeroSecion.jsx';
import NewArrivals from './NewArrivals.jsx';

function App() {
  // This is the main App component that renders the HomepagePromo component
  return (
   <div>
   <HomepagePromo />
   <NavigationMenu />
   <HeroSection />
   <NewArrivals />
   </div>
  )
}

export default App;
