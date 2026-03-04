-- ============================================
-- GeoGuiz Seed Data
-- 50 Flag Questions + 50 Capital Questions
-- ============================================

-- ========== FLAG QUESTIONS (50) ==========

INSERT INTO questions (type, prompt, choices, answer, difficulty, region) VALUES

-- Europe (15)
('flag', '🇫🇷', '["France", "Italy", "Belgium", "Romania"]', 'France', 'easy', 'europe'),
('flag', '🇩🇪', '["Germany", "Belgium", "Austria", "Netherlands"]', 'Germany', 'easy', 'europe'),
('flag', '🇮🇹', '["Italy", "Mexico", "Ireland", "Hungary"]', 'Italy', 'easy', 'europe'),
('flag', '🇪🇸', '["Spain", "Portugal", "Mexico", "Chile"]', 'Spain', 'easy', 'europe'),
('flag', '🇬🇧', '["United Kingdom", "Australia", "New Zealand", "Iceland"]', 'United Kingdom', 'easy', 'europe'),
('flag', '🇵🇹', '["Portugal", "Brazil", "Spain", "Italy"]', 'Portugal', 'medium', 'europe'),
('flag', '🇳🇱', '["Netherlands", "Luxembourg", "France", "Russia"]', 'Netherlands', 'medium', 'europe'),
('flag', '🇸🇪', '["Sweden", "Finland", "Denmark", "Norway"]', 'Sweden', 'medium', 'europe'),
('flag', '🇳🇴', '["Norway", "Iceland", "Finland", "Denmark"]', 'Norway', 'medium', 'europe'),
('flag', '🇵🇱', '["Poland", "Indonesia", "Monaco", "Singapore"]', 'Poland', 'medium', 'europe'),
('flag', '🇬🇷', '["Greece", "Uruguay", "Argentina", "Honduras"]', 'Greece', 'medium', 'europe'),
('flag', '🇨🇭', '["Switzerland", "Denmark", "Austria", "Red Cross"]', 'Switzerland', 'medium', 'europe'),
('flag', '🇦🇹', '["Austria", "Latvia", "Peru", "Canada"]', 'Austria', 'hard', 'europe'),
('flag', '🇷🇴', '["Romania", "Chad", "Moldova", "Andorra"]', 'Romania', 'hard', 'europe'),
('flag', '🇭🇷', '["Croatia", "Serbia", "Slovenia", "Slovakia"]', 'Croatia', 'hard', 'europe'),

-- Asia (12)
('flag', '🇯🇵', '["Japan", "Bangladesh", "Palau", "South Korea"]', 'Japan', 'easy', 'asia'),
('flag', '🇨🇳', '["China", "Vietnam", "Hong Kong", "Taiwan"]', 'China', 'easy', 'asia'),
('flag', '🇰🇷', '["South Korea", "North Korea", "Japan", "Laos"]', 'South Korea', 'easy', 'asia'),
('flag', '🇮🇳', '["India", "Niger", "Ireland", "Ivory Coast"]', 'India', 'easy', 'asia'),
('flag', '🇹🇷', '["Turkey", "Tunisia", "Pakistan", "Algeria"]', 'Turkey', 'medium', 'asia'),
('flag', '🇹🇭', '["Thailand", "Costa Rica", "North Korea", "Laos"]', 'Thailand', 'medium', 'asia'),
('flag', '🇻🇳', '["Vietnam", "China", "Morocco", "Turkey"]', 'Vietnam', 'medium', 'asia'),
('flag', '🇮🇩', '["Indonesia", "Poland", "Monaco", "Singapore"]', 'Indonesia', 'hard', 'asia'),
('flag', '🇵🇭', '["Philippines", "Czech Republic", "Cuba", "Puerto Rico"]', 'Philippines', 'medium', 'asia'),
('flag', '🇲🇾', '["Malaysia", "United States", "Liberia", "Chile"]', 'Malaysia', 'hard', 'asia'),
('flag', '🇸🇬', '["Singapore", "Indonesia", "Turkey", "Tunisia"]', 'Singapore', 'hard', 'asia'),
('flag', '🇵🇰', '["Pakistan", "Saudi Arabia", "Algeria", "Mauritania"]', 'Pakistan', 'medium', 'asia'),

-- Americas (12)
('flag', '🇺🇸', '["United States", "Liberia", "Malaysia", "Puerto Rico"]', 'United States', 'easy', 'americas'),
('flag', '🇨🇦', '["Canada", "Peru", "Switzerland", "Denmark"]', 'Canada', 'easy', 'americas'),
('flag', '🇧🇷', '["Brazil", "Portugal", "Colombia", "Argentina"]', 'Brazil', 'easy', 'americas'),
('flag', '🇲🇽', '["Mexico", "Italy", "Ireland", "Hungary"]', 'Mexico', 'easy', 'americas'),
('flag', '🇦🇷', '["Argentina", "Uruguay", "El Salvador", "Honduras"]', 'Argentina', 'medium', 'americas'),
('flag', '🇨🇴', '["Colombia", "Ecuador", "Venezuela", "Romania"]', 'Colombia', 'medium', 'americas'),
('flag', '🇨🇱', '["Chile", "Texas", "Cuba", "Puerto Rico"]', 'Chile', 'medium', 'americas'),
('flag', '🇵🇪', '["Peru", "Canada", "Austria", "Latvia"]', 'Peru', 'medium', 'americas'),
('flag', '🇨🇺', '["Cuba", "Puerto Rico", "Czech Republic", "Philippines"]', 'Cuba', 'hard', 'americas'),
('flag', '🇯🇲', '["Jamaica", "Scotland", "Tanzania", "South Africa"]', 'Jamaica', 'hard', 'americas'),
('flag', '🇺🇾', '["Uruguay", "Greece", "Argentina", "El Salvador"]', 'Uruguay', 'hard', 'americas'),
('flag', '🇪🇨', '["Ecuador", "Colombia", "Venezuela", "Bolivia"]', 'Ecuador', 'hard', 'americas'),

-- Africa (6)
('flag', '🇿🇦', '["South Africa", "Ghana", "Cameroon", "Senegal"]', 'South Africa', 'medium', 'africa'),
('flag', '🇪🇬', '["Egypt", "Iraq", "Syria", "Yemen"]', 'Egypt', 'easy', 'africa'),
('flag', '🇳🇬', '["Nigeria", "India", "Ireland", "Ivory Coast"]', 'Nigeria', 'medium', 'africa'),
('flag', '🇰🇪', '["Kenya", "South Sudan", "Palestine", "Jordan"]', 'Kenya', 'hard', 'africa'),
('flag', '🇲🇦', '["Morocco", "Vietnam", "Turkey", "Tunisia"]', 'Morocco', 'hard', 'africa'),
('flag', '🇬🇭', '["Ghana", "Bolivia", "Lithuania", "Cameroon"]', 'Ghana', 'hard', 'africa'),

-- Oceania (5)
('flag', '🇦🇺', '["Australia", "New Zealand", "United Kingdom", "Fiji"]', 'Australia', 'easy', 'oceania'),
('flag', '🇳🇿', '["New Zealand", "Australia", "United Kingdom", "Tonga"]', 'New Zealand', 'medium', 'oceania'),
('flag', '🇫🇯', '["Fiji", "Tuvalu", "New Zealand", "Samoa"]', 'Fiji', 'hard', 'oceania'),
('flag', '🇹🇴', '["Tonga", "Switzerland", "Georgia", "England"]', 'Tonga', 'hard', 'oceania'),
('flag', '🇵🇬', '["Papua New Guinea", "Trinidad and Tobago", "Guyana", "Mozambique"]', 'Papua New Guinea', 'hard', 'oceania');

-- ========== CAPITAL QUESTIONS (50) ==========

INSERT INTO questions (type, prompt, choices, answer, difficulty, region) VALUES

-- Europe (15)
('capital', 'What is the capital of France?', '["Paris", "Lyon", "Marseille", "Nice"]', 'Paris', 'easy', 'europe'),
('capital', 'What is the capital of Germany?', '["Berlin", "Munich", "Frankfurt", "Hamburg"]', 'Berlin', 'easy', 'europe'),
('capital', 'What is the capital of Italy?', '["Rome", "Milan", "Naples", "Florence"]', 'Rome', 'easy', 'europe'),
('capital', 'What is the capital of Spain?', '["Madrid", "Barcelona", "Seville", "Valencia"]', 'Madrid', 'easy', 'europe'),
('capital', 'What is the capital of United Kingdom?', '["London", "Manchester", "Edinburgh", "Birmingham"]', 'London', 'easy', 'europe'),
('capital', 'What is the capital of Portugal?', '["Lisbon", "Porto", "Faro", "Braga"]', 'Lisbon', 'medium', 'europe'),
('capital', 'What is the capital of Netherlands?', '["Amsterdam", "Rotterdam", "The Hague", "Utrecht"]', 'Amsterdam', 'medium', 'europe'),
('capital', 'What is the capital of Sweden?', '["Stockholm", "Gothenburg", "Malmö", "Uppsala"]', 'Stockholm', 'medium', 'europe'),
('capital', 'What is the capital of Poland?', '["Warsaw", "Krakow", "Gdansk", "Wroclaw"]', 'Warsaw', 'medium', 'europe'),
('capital', 'What is the capital of Switzerland?', '["Bern", "Zurich", "Geneva", "Basel"]', 'Bern', 'hard', 'europe'),
('capital', 'What is the capital of Austria?', '["Vienna", "Salzburg", "Graz", "Innsbruck"]', 'Vienna', 'medium', 'europe'),
('capital', 'What is the capital of Norway?', '["Oslo", "Bergen", "Trondheim", "Stavanger"]', 'Oslo', 'medium', 'europe'),
('capital', 'What is the capital of Finland?', '["Helsinki", "Turku", "Tampere", "Espoo"]', 'Helsinki', 'medium', 'europe'),
('capital', 'What is the capital of Denmark?', '["Copenhagen", "Aarhus", "Odense", "Aalborg"]', 'Copenhagen', 'medium', 'europe'),
('capital', 'What is the capital of Czech Republic?', '["Prague", "Brno", "Ostrava", "Plzen"]', 'Prague', 'medium', 'europe'),

-- Asia (13)
('capital', 'What is the capital of Japan?', '["Tokyo", "Osaka", "Kyoto", "Yokohama"]', 'Tokyo', 'easy', 'asia'),
('capital', 'What is the capital of China?', '["Beijing", "Shanghai", "Guangzhou", "Shenzhen"]', 'Beijing', 'easy', 'asia'),
('capital', 'What is the capital of South Korea?', '["Seoul", "Busan", "Incheon", "Daegu"]', 'Seoul', 'easy', 'asia'),
('capital', 'What is the capital of India?', '["New Delhi", "Mumbai", "Bangalore", "Kolkata"]', 'New Delhi', 'easy', 'asia'),
('capital', 'What is the capital of Thailand?', '["Bangkok", "Chiang Mai", "Phuket", "Pattaya"]', 'Bangkok', 'medium', 'asia'),
('capital', 'What is the capital of Vietnam?', '["Hanoi", "Ho Chi Minh City", "Da Nang", "Hue"]', 'Hanoi', 'medium', 'asia'),
('capital', 'What is the capital of Indonesia?', '["Jakarta", "Bali", "Surabaya", "Bandung"]', 'Jakarta', 'medium', 'asia'),
('capital', 'What is the capital of Philippines?', '["Manila", "Cebu", "Davao", "Quezon City"]', 'Manila', 'medium', 'asia'),
('capital', 'What is the capital of Turkey?', '["Ankara", "Istanbul", "Izmir", "Antalya"]', 'Ankara', 'hard', 'asia'),
('capital', 'What is the capital of Pakistan?', '["Islamabad", "Karachi", "Lahore", "Peshawar"]', 'Islamabad', 'hard', 'asia'),
('capital', 'What is the capital of Malaysia?', '["Kuala Lumpur", "Penang", "Johor Bahru", "Kota Kinabalu"]', 'Kuala Lumpur', 'medium', 'asia'),
('capital', 'What is the capital of Myanmar?', '["Naypyidaw", "Yangon", "Mandalay", "Bagan"]', 'Naypyidaw', 'hard', 'asia'),
('capital', 'What is the capital of Sri Lanka?', '["Sri Jayawardenepura Kotte", "Colombo", "Kandy", "Galle"]', 'Sri Jayawardenepura Kotte', 'hard', 'asia'),

-- Americas (12)
('capital', 'What is the capital of United States?', '["Washington D.C.", "New York", "Los Angeles", "Chicago"]', 'Washington D.C.', 'easy', 'americas'),
('capital', 'What is the capital of Canada?', '["Ottawa", "Toronto", "Vancouver", "Montreal"]', 'Ottawa', 'medium', 'americas'),
('capital', 'What is the capital of Brazil?', '["Brasília", "São Paulo", "Rio de Janeiro", "Salvador"]', 'Brasília', 'medium', 'americas'),
('capital', 'What is the capital of Mexico?', '["Mexico City", "Guadalajara", "Cancun", "Monterrey"]', 'Mexico City', 'easy', 'americas'),
('capital', 'What is the capital of Argentina?', '["Buenos Aires", "Córdoba", "Rosario", "Mendoza"]', 'Buenos Aires', 'medium', 'americas'),
('capital', 'What is the capital of Colombia?', '["Bogotá", "Medellín", "Cali", "Cartagena"]', 'Bogotá', 'medium', 'americas'),
('capital', 'What is the capital of Peru?', '["Lima", "Cusco", "Arequipa", "Trujillo"]', 'Lima', 'medium', 'americas'),
('capital', 'What is the capital of Chile?', '["Santiago", "Valparaíso", "Concepción", "Antofagasta"]', 'Santiago', 'medium', 'americas'),
('capital', 'What is the capital of Cuba?', '["Havana", "Santiago de Cuba", "Camagüey", "Santa Clara"]', 'Havana', 'medium', 'americas'),
('capital', 'What is the capital of Jamaica?', '["Kingston", "Montego Bay", "Spanish Town", "Portmore"]', 'Kingston', 'hard', 'americas'),
('capital', 'What is the capital of Ecuador?', '["Quito", "Guayaquil", "Cuenca", "Ambato"]', 'Quito', 'hard', 'americas'),
('capital', 'What is the capital of Bolivia?', '["Sucre", "La Paz", "Santa Cruz", "Cochabamba"]', 'Sucre', 'hard', 'americas'),

-- Africa (6)
('capital', 'What is the capital of Egypt?', '["Cairo", "Alexandria", "Luxor", "Giza"]', 'Cairo', 'easy', 'africa'),
('capital', 'What is the capital of South Africa?', '["Pretoria", "Cape Town", "Johannesburg", "Durban"]', 'Pretoria', 'hard', 'africa'),
('capital', 'What is the capital of Nigeria?', '["Abuja", "Lagos", "Kano", "Ibadan"]', 'Abuja', 'hard', 'africa'),
('capital', 'What is the capital of Kenya?', '["Nairobi", "Mombasa", "Kisumu", "Nakuru"]', 'Nairobi', 'medium', 'africa'),
('capital', 'What is the capital of Morocco?', '["Rabat", "Casablanca", "Marrakech", "Fes"]', 'Rabat', 'hard', 'africa'),
('capital', 'What is the capital of Ethiopia?', '["Addis Ababa", "Dire Dawa", "Mekelle", "Gondar"]', 'Addis Ababa', 'hard', 'africa'),

-- Oceania (4)
('capital', 'What is the capital of Australia?', '["Canberra", "Sydney", "Melbourne", "Brisbane"]', 'Canberra', 'medium', 'oceania'),
('capital', 'What is the capital of New Zealand?', '["Wellington", "Auckland", "Christchurch", "Hamilton"]', 'Wellington', 'medium', 'oceania'),
('capital', 'What is the capital of Fiji?', '["Suva", "Nadi", "Lautoka", "Labasa"]', 'Suva', 'hard', 'oceania'),
('capital', 'What is the capital of Papua New Guinea?', '["Port Moresby", "Lae", "Mount Hagen", "Madang"]', 'Port Moresby', 'hard', 'oceania');
