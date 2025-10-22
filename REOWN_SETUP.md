# Reown AppKit Setup

This project is configured with Reown AppKit to support Celo and Base networks.

## Setup Instructions

1. **Get a Project ID from Reown Dashboard**
   - Visit https://dashboard.reown.com
   - Create a new project
   - Copy your project ID

2. **Configure Environment Variables**
   - Create a `.env.local` file in the root directory
   - Add your project ID:
   ```
   NEXT_PUBLIC_REOWN_PROJECT_ID=your_project_id_here
   ```

3. **Update the Project ID in Code**
   - If you don't want to use environment variables, you can directly update the `projectId` in `lib/providers/appkit-provider.tsx`

## Features

- ✅ Wallet connection with multiple providers
- ✅ Support for Celo and Base networks
- ✅ Disconnect functionality
- ✅ Responsive UI with Tailwind CSS

## Usage

The connect button is available on the main page. Users can:
- Connect their wallet using various providers (MetaMask, WalletConnect, etc.)
- Switch between Celo and Base networks
- Disconnect their wallet

## Networks Supported

- **Celo**: Mainnet and Testnet
- **Base**: Mainnet and Testnet

## Next Steps

1. Get your project ID from Reown Dashboard
2. Update the environment variable or code
3. Test the wallet connection functionality
4. Customize the UI and add more features as needed



