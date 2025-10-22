import React, { useState, useEffect } from 'react';
import { Phone, ArrowRight, Loader2, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

export default function RegisterPage({ onNext }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+964'); // Iraq default
  const [isLoading, setIsLoading] = useState(false);
  const [countries, setCountries] = useState([]);
  const [isLoadingCountries, setIsLoadingCountries] = useState(true);
  const [authMethod, setAuthMethod] = useState('phone'); // 'phone' or 'email'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [isLoginMode, setIsLoginMode] = useState(false); // true = login, false = register

  // Function to get country flag emoji from ISO code
  const getCountryFlag = (isoCode) => {
    const flagMap = {
      'IQ': '🇮🇶', 'PK': '🇵🇰', 'AF': '🇦🇫', 'IR': '🇮🇷', 'TR': '🇹🇷',
      'SA': '🇸🇦', 'AE': '🇦🇪', 'KW': '🇰🇼', 'BH': '🇧🇭', 'QA': '🇶🇦',
      'OM': '🇴🇲', 'JO': '🇯🇴', 'LB': '🇱🇧', 'SY': '🇸🇾', 'IL': '🇮🇱',
      'PS': '🇵🇸', 'EG': '🇪🇬', 'MA': '🇲🇦', 'DZ': '🇩🇿', 'TN': '🇹🇳',
      'LY': '🇱🇾', 'SD': '🇸🇩', 'BD': '🇧🇩', 'IN': '🇮🇳', 'LK': '🇱🇰',
      'NP': '🇳🇵', 'BT': '🇧🇹', 'MV': '🇲🇻', 'CN': '🇨🇳', 'JP': '🇯🇵',
      'KR': '🇰🇷', 'VN': '🇻🇳', 'TH': '🇹🇭', 'MY': '🇲🇾', 'SG': '🇸🇬',
      'PH': '🇵🇭', 'ID': '🇮🇩', 'MM': '🇲🇲', 'KH': '🇰🇭', 'LA': '🇱🇦',
      'BN': '🇧🇳', 'US': '🇺🇸', 'CA': '🇨🇦', 'MX': '🇲🇽', 'BR': '🇧🇷',
      'AR': '🇦🇷', 'CL': '🇨🇱', 'CO': '🇨🇴', 'PE': '🇵🇪', 'VE': '🇻🇪',
      'GB': '🇬🇧', 'DE': '🇩🇪', 'FR': '🇫🇷', 'IT': '🇮🇹', 'ES': '🇪🇸',
      'NL': '🇳🇱', 'SE': '🇸🇪', 'NO': '🇳🇴', 'DK': '🇩🇰', 'CH': '🇨🇭',
      'AT': '🇦🇹', 'BE': '🇧🇪', 'PT': '🇵🇹', 'GR': '🇬🇷', 'RU': '🇷🇺',
      'UA': '🇺🇦', 'PL': '🇵🇱', 'CZ': '🇨🇿', 'SK': '🇸🇰', 'HU': '🇭🇺',
      'RO': '🇷🇴', 'BG': '🇧🇬', 'HR': '🇭🇷', 'SI': '🇸🇮', 'RS': '🇷🇸',
      'ME': '🇲🇪', 'BA': '🇧🇦', 'MK': '🇲🇰', 'AL': '🇦🇱', 'XK': '🇽🇰',
      'ZA': '🇿🇦', 'NG': '🇳🇬', 'KE': '🇰🇪', 'GH': '🇬🇭', 'UG': '🇺🇬',
      'TZ': '🇹🇿', 'RW': '🇷🇼', 'ET': '🇪🇹', 'SO': '🇸🇴', 'DJ': '🇩🇯',
      'TD': '🇹🇩', 'CF': '🇨🇫', 'CM': '🇨🇲', 'CV': '🇨🇻', 'ST': '🇸🇹',
      'GQ': '🇬🇶', 'GA': '🇬🇦', 'CG': '🇨🇬', 'CD': '🇨🇩', 'AO': '🇦🇴',
      'GW': '🇬🇼', 'IO': '🇮🇴', 'AC': '🇦🇨', 'SC': '🇸🇨', 'AU': '🇦🇺',
      'NZ': '🇳🇿', 'FJ': '🇫🇯', 'WS': '🇼🇸', 'TO': '🇹🇴', 'VU': '🇻🇺',
      'NC': '🇳🇨', 'PF': '🇵🇫'
    };
    return flagMap[isoCode] || '🏳️';
  };

  // Fetch countries from country.io phone API
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setIsLoadingCountries(true);
        
        // Fetch phone codes from country.io
        const phoneResponse = await fetch('https://country.io/phone.json');
        const phoneData = await phoneResponse.json();
        
        // Fetch country names from country.io
        const namesResponse = await fetch('https://country.io/names.json');
        const namesData = await namesResponse.json();
        
        // Process countries data
        const processedCountries = Object.entries(phoneData)
          .map(([countryCode, phoneCode]) => {
            const countryName = namesData[countryCode] || countryCode;
            
            return {
              code: `+${phoneCode}`,
              country: countryName,
              flag: getCountryFlag(countryCode),
              fullName: countryName,
              isoCode: countryCode
            };
          })
          .filter(country => country.code && country.code !== '+0') // Filter out invalid codes
          .sort((a, b) => {
            // Put Iraq first, then Pakistan, then sort others alphabetically
            if (a.country.toLowerCase().includes('iraq')) return -1;
            if (b.country.toLowerCase().includes('iraq')) return 1;
            if (a.country.toLowerCase().includes('pakistan')) return -1;
            if (b.country.toLowerCase().includes('pakistan')) return 1;
            return a.country.localeCompare(b.country);
          });
        
        setCountries(processedCountries);
        
        // Set Iraq as default if available
        const iraq = processedCountries.find(country => 
          country.country.toLowerCase().includes('iraq')
        );
        if (iraq) {
          setCountryCode(iraq.code);
        } else {
          // Fallback to hardcoded Iraq if not found in API
          setCountryCode('+964');
        }
      } catch (error) {
        console.error('Error fetching countries:', error);
        // Comprehensive fallback countries list (Iraq first, then Pakistan, then all others)
        setCountries([
          { code: '+964', country: 'Iraq', flag: '🇮🇶', fullName: 'Iraq' },
          { code: '+92', country: 'Pakistan', flag: '🇵🇰', fullName: 'Pakistan' },
          { code: '+93', country: 'Afghanistan', flag: '🇦🇫', fullName: 'Afghanistan' },
          { code: '+98', country: 'Iran', flag: '🇮🇷', fullName: 'Iran' },
          { code: '+90', country: 'Turkey', flag: '🇹🇷', fullName: 'Turkey' },
          { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦', fullName: 'Saudi Arabia' },
          { code: '+971', country: 'UAE', flag: '🇦🇪', fullName: 'United Arab Emirates' },
          { code: '+965', country: 'Kuwait', flag: '🇰🇼', fullName: 'Kuwait' },
          { code: '+973', country: 'Bahrain', flag: '🇧🇭', fullName: 'Bahrain' },
          { code: '+974', country: 'Qatar', flag: '🇶🇦', fullName: 'Qatar' },
          { code: '+968', country: 'Oman', flag: '🇴🇲', fullName: 'Oman' },
          { code: '+962', country: 'Jordan', flag: '🇯🇴', fullName: 'Jordan' },
          { code: '+961', country: 'Lebanon', flag: '🇱🇧', fullName: 'Lebanon' },
          { code: '+963', country: 'Syria', flag: '🇸🇾', fullName: 'Syria' },
          { code: '+972', country: 'Israel', flag: '🇮🇱', fullName: 'Israel' },
          { code: '+970', country: 'Palestine', flag: '🇵🇸', fullName: 'Palestine' },
          { code: '+20', country: 'Egypt', flag: '🇪🇬', fullName: 'Egypt' },
          { code: '+212', country: 'Morocco', flag: '🇲🇦', fullName: 'Morocco' },
          { code: '+213', country: 'Algeria', flag: '🇩🇿', fullName: 'Algeria' },
          { code: '+216', country: 'Tunisia', flag: '🇹🇳', fullName: 'Tunisia' },
          { code: '+218', country: 'Libya', flag: '🇱🇾', fullName: 'Libya' },
          { code: '+249', country: 'Sudan', flag: '🇸🇩', fullName: 'Sudan' },
          { code: '+880', country: 'Bangladesh', flag: '🇧🇩', fullName: 'Bangladesh' },
          { code: '+91', country: 'India', flag: '🇮🇳', fullName: 'India' },
          { code: '+94', country: 'Sri Lanka', flag: '🇱🇰', fullName: 'Sri Lanka' },
          { code: '+977', country: 'Nepal', flag: '🇳🇵', fullName: 'Nepal' },
          { code: '+975', country: 'Bhutan', flag: '🇧🇹', fullName: 'Bhutan' },
          { code: '+960', country: 'Maldives', flag: '🇲🇻', fullName: 'Maldives' },
          { code: '+86', country: 'China', flag: '🇨🇳', fullName: 'China' },
          { code: '+81', country: 'Japan', flag: '🇯🇵', fullName: 'Japan' },
          { code: '+82', country: 'South Korea', flag: '🇰🇷', fullName: 'South Korea' },
          { code: '+84', country: 'Vietnam', flag: '🇻🇳', fullName: 'Vietnam' },
          { code: '+66', country: 'Thailand', flag: '🇹🇭', fullName: 'Thailand' },
          { code: '+60', country: 'Malaysia', flag: '🇲🇾', fullName: 'Malaysia' },
          { code: '+65', country: 'Singapore', flag: '🇸🇬', fullName: 'Singapore' },
          { code: '+63', country: 'Philippines', flag: '🇵🇭', fullName: 'Philippines' },
          { code: '+62', country: 'Indonesia', flag: '🇮🇩', fullName: 'Indonesia' },
          { code: '+95', country: 'Myanmar', flag: '🇲🇲', fullName: 'Myanmar' },
          { code: '+855', country: 'Cambodia', flag: '🇰🇭', fullName: 'Cambodia' },
          { code: '+856', country: 'Laos', flag: '🇱🇦', fullName: 'Laos' },
          { code: '+673', country: 'Brunei', flag: '🇧🇳', fullName: 'Brunei' },
          { code: '+1', country: 'United States', flag: '🇺🇸', fullName: 'United States' },
          { code: '+1', country: 'Canada', flag: '🇨🇦', fullName: 'Canada' },
          { code: '+52', country: 'Mexico', flag: '🇲🇽', fullName: 'Mexico' },
          { code: '+55', country: 'Brazil', flag: '🇧🇷', fullName: 'Brazil' },
          { code: '+54', country: 'Argentina', flag: '🇦🇷', fullName: 'Argentina' },
          { code: '+56', country: 'Chile', flag: '🇨🇱', fullName: 'Chile' },
          { code: '+57', country: 'Colombia', flag: '🇨🇴', fullName: 'Colombia' },
          { code: '+51', country: 'Peru', flag: '🇵🇪', fullName: 'Peru' },
          { code: '+58', country: 'Venezuela', flag: '🇻🇪', fullName: 'Venezuela' },
          { code: '+44', country: 'United Kingdom', flag: '🇬🇧', fullName: 'United Kingdom' },
          { code: '+49', country: 'Germany', flag: '🇩🇪', fullName: 'Germany' },
          { code: '+33', country: 'France', flag: '🇫🇷', fullName: 'France' },
          { code: '+39', country: 'Italy', flag: '🇮🇹', fullName: 'Italy' },
          { code: '+34', country: 'Spain', flag: '🇪🇸', fullName: 'Spain' },
          { code: '+31', country: 'Netherlands', flag: '🇳🇱', fullName: 'Netherlands' },
          { code: '+46', country: 'Sweden', flag: '🇸🇪', fullName: 'Sweden' },
          { code: '+47', country: 'Norway', flag: '🇳🇴', fullName: 'Norway' },
          { code: '+45', country: 'Denmark', flag: '🇩🇰', fullName: 'Denmark' },
          { code: '+41', country: 'Switzerland', flag: '🇨🇭', fullName: 'Switzerland' },
          { code: '+43', country: 'Austria', flag: '🇦🇹', fullName: 'Austria' },
          { code: '+32', country: 'Belgium', flag: '🇧🇪', fullName: 'Belgium' },
          { code: '+351', country: 'Portugal', flag: '🇵🇹', fullName: 'Portugal' },
          { code: '+30', country: 'Greece', flag: '🇬🇷', fullName: 'Greece' },
          { code: '+7', country: 'Russia', flag: '🇷🇺', fullName: 'Russia' },
          { code: '+380', country: 'Ukraine', flag: '🇺🇦', fullName: 'Ukraine' },
          { code: '+48', country: 'Poland', flag: '🇵🇱', fullName: 'Poland' },
          { code: '+420', country: 'Czech Republic', flag: '🇨🇿', fullName: 'Czech Republic' },
          { code: '+421', country: 'Slovakia', flag: '🇸🇰', fullName: 'Slovakia' },
          { code: '+36', country: 'Hungary', flag: '🇭🇺', fullName: 'Hungary' },
          { code: '+40', country: 'Romania', flag: '🇷🇴', fullName: 'Romania' },
          { code: '+359', country: 'Bulgaria', flag: '🇧🇬', fullName: 'Bulgaria' },
          { code: '+385', country: 'Croatia', flag: '🇭🇷', fullName: 'Croatia' },
          { code: '+386', country: 'Slovenia', flag: '🇸🇮', fullName: 'Slovenia' },
          { code: '+381', country: 'Serbia', flag: '🇷🇸', fullName: 'Serbia' },
          { code: '+382', country: 'Montenegro', flag: '🇲🇪', fullName: 'Montenegro' },
          { code: '+387', country: 'Bosnia', flag: '🇧🇦', fullName: 'Bosnia and Herzegovina' },
          { code: '+389', country: 'North Macedonia', flag: '🇲🇰', fullName: 'North Macedonia' },
          { code: '+355', country: 'Albania', flag: '🇦🇱', fullName: 'Albania' },
          { code: '+383', country: 'Kosovo', flag: '🇽🇰', fullName: 'Kosovo' },
          { code: '+27', country: 'South Africa', flag: '🇿🇦', fullName: 'South Africa' },
          { code: '+234', country: 'Nigeria', flag: '🇳🇬', fullName: 'Nigeria' },
          { code: '+254', country: 'Kenya', flag: '🇰🇪', fullName: 'Kenya' },
          { code: '+233', country: 'Ghana', flag: '🇬🇭', fullName: 'Ghana' },
          { code: '+256', country: 'Uganda', flag: '🇺🇬', fullName: 'Uganda' },
          { code: '+255', country: 'Tanzania', flag: '🇹🇿', fullName: 'Tanzania' },
          { code: '+250', country: 'Rwanda', flag: '🇷🇼', fullName: 'Rwanda' },
          { code: '+251', country: 'Ethiopia', flag: '🇪🇹', fullName: 'Ethiopia' },
          { code: '+252', country: 'Somalia', flag: '🇸🇴', fullName: 'Somalia' },
          { code: '+253', country: 'Djibouti', flag: '🇩🇯', fullName: 'Djibouti' },
          { code: '+235', country: 'Chad', flag: '🇹🇩', fullName: 'Chad' },
          { code: '+236', country: 'Central African Republic', flag: '🇨🇫', fullName: 'Central African Republic' },
          { code: '+237', country: 'Cameroon', flag: '🇨🇲', fullName: 'Cameroon' },
          { code: '+238', country: 'Cape Verde', flag: '🇨🇻', fullName: 'Cape Verde' },
          { code: '+239', country: 'São Tomé', flag: '🇸🇹', fullName: 'São Tomé and Príncipe' },
          { code: '+240', country: 'Equatorial Guinea', flag: '🇬🇶', fullName: 'Equatorial Guinea' },
          { code: '+241', country: 'Gabon', flag: '🇬🇦', fullName: 'Gabon' },
          { code: '+242', country: 'Republic of Congo', flag: '🇨🇬', fullName: 'Republic of the Congo' },
          { code: '+243', country: 'Democratic Republic of Congo', flag: '🇨🇩', fullName: 'Democratic Republic of the Congo' },
          { code: '+244', country: 'Angola', flag: '🇦🇴', fullName: 'Angola' },
          { code: '+245', country: 'Guinea-Bissau', flag: '🇬🇼', fullName: 'Guinea-Bissau' },
          { code: '+246', country: 'British Indian Ocean Territory', flag: '🇮🇴', fullName: 'British Indian Ocean Territory' },
          { code: '+247', country: 'Ascension Island', flag: '🇦🇨', fullName: 'Ascension Island' },
          { code: '+248', country: 'Seychelles', flag: '🇸🇨', fullName: 'Seychelles' },
          { code: '+61', country: 'Australia', flag: '🇦🇺', fullName: 'Australia' },
          { code: '+64', country: 'New Zealand', flag: '🇳🇿', fullName: 'New Zealand' },
          { code: '+679', country: 'Fiji', flag: '🇫🇯', fullName: 'Fiji' },
          { code: '+685', country: 'Samoa', flag: '🇼🇸', fullName: 'Samoa' },
          { code: '+676', country: 'Tonga', flag: '🇹🇴', fullName: 'Tonga' },
          { code: '+678', country: 'Vanuatu', flag: '🇻🇺', fullName: 'Vanuatu' },
          { code: '+687', country: 'New Caledonia', flag: '🇳🇨', fullName: 'New Caledonia' },
          { code: '+689', country: 'French Polynesia', flag: '🇵🇫', fullName: 'French Polynesia' }
        ]);
      } finally {
        setIsLoadingCountries(false);
      }
    };

    fetchCountries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLoginMode) {
      // Login validation
      if (authMethod === 'phone') {
        if (!phoneNumber.trim()) {
          alert('Please enter your phone number');
          return;
        }
      } else {
        if (!email.trim() || !password.trim()) {
          alert('Please enter both email and password');
          return;
        }
      }
    } else {
      // Register validation
      if (authMethod === 'phone') {
        if (!phoneNumber.trim() || !fullName.trim()) {
          alert('Please enter your phone number and full name');
          return;
        }
      } else {
        if (!email.trim() || !password.trim() || !confirmPassword.trim() || !fullName.trim()) {
          alert('Please fill in all required fields');
          return;
        }
        
        if (password !== confirmPassword) {
          alert('Passwords do not match');
          return;
        }
        
        if (password.length < 6) {
          alert('Password must be at least 6 characters long');
          return;
        }
      }
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Pass login mode to parent
      onNext(isLoginMode);
    }, 1000);
  };

  const selectedCountry = countries.find(country => country.code === countryCode);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl items-center justify-center mb-4">
            <span className="text-white text-2xl">BM</span>
          </div>
          <h1 className="text-gray-900 dark:text-white mb-2">BidMaster Admin Panel</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Create your admin account
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>{isLoginMode ? 'Admin Login' : 'Create Account'}</CardTitle>
            <CardDescription>
              {isLoginMode ? 'Sign in to your admin account' : 'Sign up for your admin account'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Auth Method Toggle */}
            <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 mb-6">
              <button
                type="button"
                onClick={() => setAuthMethod('phone')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  authMethod === 'phone'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Phone className="h-4 w-4 inline mr-2" />
                Phone & OTP
              </button>
              <button
                type="button"
                onClick={() => setAuthMethod('email')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  authMethod === 'email'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Mail className="h-4 w-4 inline mr-2" />
                Email & Password
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name - Only for Register */}
              {!isLoginMode && (
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="John Doe"
                      className="pl-10"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {authMethod === 'phone' ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <div className="flex gap-2">
                      <Select value={countryCode} onValueChange={setCountryCode} disabled={isLoadingCountries}>
                        <SelectTrigger className="w-32">
                          <SelectValue>
                            {isLoadingCountries ? (
                              <div className="flex items-center gap-2">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span className="text-sm">Loading...</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span>{selectedCountry?.flag}</span>
                                <span className="text-sm">{countryCode}</span>
                              </div>
                            )}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                          {countries.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              <div className="flex items-center gap-2">
                                <span>{country.flag}</span>
                                <span className="text-sm">{country.code}</span>
                                <span className="text-xs text-gray-500">{country.country}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      
                      <div className="flex-1 relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="123 456 7890"
                          className="pl-10"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      Full number: {countryCode} {phoneNumber}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <Phone className="h-4 w-4 text-blue-600" />
                    <span className="text-xs text-blue-700 dark:text-blue-400">
                      SMS verification code will be sent to {countryCode} {phoneNumber || 'your number'}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@bidmaster.com"
                        className="pl-10"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        className="pl-10 pr-10"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password - Only for Register */}
                  {!isLoginMode && (
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password *</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          className="pl-10 pr-10"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                    <Lock className="h-4 w-4 text-green-600" />
                    <span className="text-xs text-green-700 dark:text-green-400">
                      Secure account creation with email and password
                    </span>
                  </div>
                </>
              )}

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                disabled={isLoading || (authMethod === 'phone' && isLoadingCountries)}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isLoginMode 
                      ? (authMethod === 'phone' ? 'Signing in...' : 'Signing in...')
                      : (authMethod === 'phone' ? 'Sending OTP...' : 'Creating Account...')
                    }
                  </>
                ) : (
                  <>
                    {isLoginMode 
                      ? (authMethod === 'phone' ? 'Sign In' : 'Sign In')
                      : (authMethod === 'phone' ? 'Send OTP' : 'Create Account')
                    }
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>

            {/* Login/Register Toggle */}
            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {isLoginMode ? "Don't have an account?" : "Already have an account?"}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsLoginMode(!isLoginMode);
                    // Clear forms when switching
                    setPhoneNumber('');
                    setEmail('');
                    setPassword('');
                    setConfirmPassword('');
                    setFullName('');
                  }}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mt-1"
                >
                  {isLoginMode ? 'Create Account' : 'Sign In'}
                </button>
              </div>
            </div>

            <div className="mt-4 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
              <p className="text-xs text-green-700 dark:text-green-400">
                🔒 Your information is secure and will not be shared
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-gray-500 mt-6">
          Protected by BidMaster Security © 2025
        </p>
      </div>
    </div>
  );
}
