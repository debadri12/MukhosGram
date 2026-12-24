const http = require('http');

function apiRequest(path, method, body) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({ status: res.statusCode, body: data });
      });
    });
    
    req.on('error', reject);
    
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function test() {
  // Test 1: Admin login with valid email
  console.log('=== Test 1: Admin login with misrasoumik71@gmail.com ===');
  const t1 = await apiRequest('/api/admin/login', 'POST', { email: 'misrasoumik71@gmail.com' });
  console.log('Status:', t1.status);
  console.log('Body:', t1.body.substring(0, 200));
  
  console.log('\n=== Test 2: Admin login with wrong email ===');
  const t2 = await apiRequest('/api/admin/login', 'POST', { email: 'wrong@gmail.com' });
  console.log('Status:', t2.status);
  console.log('Body:', t2.body.substring(0, 200));
  
  console.log('\n=== Test 3: Admin login with empty body ===');
  const t3 = await apiRequest('/api/admin/login', 'POST', {});
  console.log('Status:', t3.status);
  console.log('Body:', t3.body.substring(0, 200));
  
  console.log('\n=== Test 4: Buyer register (needs name) ===');
  const t4 = await apiRequest('/api/buyer/register', 'POST', { name: '', email: 'test@test.com' });
  console.log('Status:', t4.status);
  console.log('Body:', t4.body.substring(0, 200));
  
  console.log('\n=== Test 5: Buyer register with name ===');
  const t5 = await apiRequest('/api/buyer/register', 'POST', { name: 'Test User', email: 'test@test.com' });
  console.log('Status:', t5.status);
  console.log('Body:', t5.body.substring(0, 200));
}

test();