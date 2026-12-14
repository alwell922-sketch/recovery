// =============================================
// WALLET CONFIGURATION
// =============================================

export const WALLETS = {
  BTC: {
    name: 'Bitcoin',
    symbol: 'BTC',
    network: 'Bitcoin Network',
    address: 'bc1q30zauas2m3zm30jra2g6qhe2g2dnrpf7cqp4al', 
    warning: 'Only send Bitcoin (BTC) to this address. Sending other coins will result in lost funds.',
    color: '#f7931a',
  },
  ETH: {
    name: 'Ethereum',
    symbol: 'ETH',
    network: 'Ethereum Mainnet',
    address: '0xcAfd1398c108b3413eDC1ba89EAcfDc126bDA11d', 
    warning: 'Only send Ethereum (ETH) on the Ethereum Mainnet. Sending on other networks will result in lost funds.',
    color: '#627eea',
  },
  USDT: {
    name: 'Tether',
    symbol: 'USDT',
    network: 'ERC20 (Ethereum)',
    address: '0xcAfd1398c108b3413eDC1ba89EAcfDc126bDA11d', 
    warning: 'Only send USDT on the ERC20 (Ethereum) network. Sending USDT on any other network (TRC20, BEP20, etc.) will result in lost funds.',
    color: '#26a17b',
  },
  USDC: {
    name: 'USD Coin',
    symbol: 'USDC',
    network: 'ERC20 (Ethereum)',
    address: '0xcAfd1398c108b3413eDC1ba89EAcfDc126bDA11d', 
    warning: 'Only send USDC on the ERC20 (Ethereum) network. Sending on other networks will result in lost funds.',
    color: '#2775ca',
  },
}