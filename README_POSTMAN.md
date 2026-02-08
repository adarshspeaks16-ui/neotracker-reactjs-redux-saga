# Postman Setup for NEOTracker API Testing

This guide explains how to use the Postman collection to test the NEOTracker application APIs.

## Prerequisites

- Postman desktop app installed
- NEOTracker application running (locally or deployed)

## Import Collection

1. Open Postman
2. Click **Import** in the top left
3. Select the collection file: `postman/NEOTracker_API.postman_collection.json`
4. Import the environment files:
   - `postman/environments/Development.postman_environment.json`
   - `postman/environments/Production.postman_environment.json`

## Environment Setup

### Development Environment
1. Select **Development Environment** from the environment dropdown
2. Verify the `baseUrl` is set to `http://localhost:3001`
3. Set your NASA API key if needed

### Production Environment
1. Select **Production Environment** from the environment dropdown
2. Update `baseUrl` to your production URL
3. Set your production API keys

## Authentication Flow

The collection includes automatic authentication handling:

1. **Login First**: Use the "User Login" request to authenticate
2. **Auto Token**: The auth token is automatically stored and used in subsequent requests
3. **Token Management**: The token is automatically added to Authorization headers

## Available API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Near Earth Objects (NEO)
- `GET /api/neo/today` - Get today's NEOs
- `GET /api/neo/range` - Get NEOs by date range
- `GET /api/neo/{id}` - Get specific NEO details

### Wishlist
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist` - Add NEO to wishlist
- `DELETE /api/wishlist/{id}` - Remove from wishlist

### NASA API Proxy
- `GET /api/nasa/neo/feed` - Get NEO feed from NASA
- `GET /api/nasa/neo/lookup/{id}` - Lookup specific asteroid

## Testing Workflows

### 1. User Registration and Login
```
1. POST /api/auth/register (if available)
2. POST /api/auth/login
3. GET /api/auth/me (verify user data)
```

### 2. Browse NEOs
```
1. GET /api/neo/today (view today's asteroids)
2. GET /api/neo/range (browse by date range)
3. GET /api/neo/{id} (view specific asteroid details)
```

### 3. Wishlist Management
```
1. GET /api/wishlist (view current wishlist)
2. POST /api/wishlist (add asteroid to wishlist)
3. GET /api/wishlist (verify addition)
4. DELETE /api/wishlist/{id} (remove from wishlist)
```

### 4. NASA API Integration
```
1. GET /api/nasa/neo/feed (test NASA API proxy)
2. GET /api/nasa/neo/lookup/{id} (test specific lookup)
```

## Custom Variables

You can modify these variables in the environment:

- `baseUrl` - API base URL
- `nasaApiKey` - Your NASA API key
- `authToken` - Automatically set after login
- `neoId` - Sample NEO ID for testing
- `wishlistId` - Sample wishlist item ID
- `asteroidId` - Sample asteroid ID for NASA API

## Test Scripts

The collection includes automated test scripts that:

- Validate response status codes (200, 201, 204)
- Automatically store authentication tokens
- Provide basic response validation

## Mock Server Setup

For testing without a real backend, you can use Postman's mock servers:

1. Create a new mock server in Postman
2. Link it to the NEOTracker collection
3. Update the `baseUrl` environment variable to use the mock server URL
4. Configure example responses for each endpoint

## Performance Testing

Use Postman's Collection Runner for performance testing:

1. Select the NEOTracker collection
2. Click **Run**
3. Configure iterations and delay
4. Monitor response times and success rates

## Troubleshooting

### Common Issues

1. **401 Unauthorized**: Ensure you're logged in and the auth token is set
2. **404 Not Found**: Check that the API endpoints exist and `baseUrl` is correct
3. **CORS Errors**: Ensure the backend allows requests from your origin
4. **NASA API Errors**: Verify your NASA API key is valid and not rate-limited

### Debug Tips

1. Check the **Console** tab in Postman for detailed error messages
2. Use the **Headers** tab to verify request headers
3. Check the **Body** tab to verify request payloads
4. Enable **Show response timestamps** for performance analysis

## Best Practices

1. Always use the appropriate environment (dev/prod)
2. Keep your API keys secure using environment variables
3. Use meaningful test data in your requests
4. Regularly update the collection as API endpoints change
5. Document any custom endpoints or modifications

## Integration with CI/CD

You can integrate Postman collections into your CI/CD pipeline:

1. Use Newman (Postman's CLI tool)
2. Export the collection and environment
3. Run tests as part of your build process

Example Newman command:
```bash
newman run postman/NEOTracker_API.postman_collection.json \
  -e postman/environments/Development.postman_environment.json \
  --reporters cli,junit
```
