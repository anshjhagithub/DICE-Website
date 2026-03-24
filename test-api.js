// Simple test script to verify the API works
const fetch = require('node-fetch');

async function testAPI() {
  try {
    console.log('Testing API with sample company...');
    
    const response = await fetch('http://localhost:3000/api/generate-onboarding', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'John Doe',
        company: 'Infosys'
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ API call successful:', data);
    } else {
      console.error('❌ API call failed:', response.status, await response.text());
    }
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAPI();
