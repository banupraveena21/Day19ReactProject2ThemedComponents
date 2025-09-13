import React from 'react';

const Home = () => {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">Welcome to Themed Page</h1>
      <p>This component is wrapped with a dynamic light/dark theme using an HOC.</p>
    </div>
  );
};

export default Home;
