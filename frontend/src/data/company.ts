export const image = (file: string) => `/images/profile/${file}`;
export const company = { name: 'NexGen Fuel Works Limited', email: 'info@nexgenfuelworks.com', phone: '+254 100 254 002', headline: 'Engineering the Infrastructure That Powers East Africa.', description: 'Integrated fuel infrastructure, forecourt technology, equipment supply and precision engineering across Kenya, Uganda and Tanzania.', vision: 'To be the leader in this industry of innovative, practical and technical solutions for civil and built works construction and fuel data management in East Africa.', mission: 'To provide new solutions to the market using cutting-edge technology with a highly motivated and experienced team — a professional and reliable service provider that continuously delivers within the agreed time frame and budget.' };
export const stats = [{ value: 2018, label: 'Year established', suffix: '' }, { value: 200, label: 'Stations automated', suffix: '+' }, { value: 300, label: 'Stations maintained', suffix: '+' }, { value: 30, label: 'Piping projects', suffix: '+' }];
export const services = [
 { slug: 'fuel-dispensers', title: 'Fuel Dispensers & Forecourt Equipment', short: 'Equipment', description: 'Wayne and Tokheim equipment, supplied, installed and supported by local technical teams.', image: 'image17.jpg', capabilities: ['Supply, installation and commissioning', 'Preventive and corrective maintenance', 'Decommissioning and warranty follow-up', 'Air compressors and PCL air gauges', 'Annual calibration of equipment'] },
 { slug: 'forecourt-automation', title: 'Forecourt Automation & FMS', short: 'Automation', description: 'Connected forecourts. Real-time control. Dover Fusion technology that brings your fuel assets online.', image: 'image16.jpg', capabilities: ['Dover Fusion controller installation', 'Fuel management systems', 'Real-time tracking and reconciliation', 'Support for automation-related issues'] },
 { slug: 'tank-gauging', title: 'ATG & Wet-Stock Management', short: 'Wet stock', description: 'Precise inventory visibility, leak detection and tank monitoring.', image: 'image54.jpg', capabilities: ['Dover ATG supply and commissioning', 'Inventory and leak-detection alarms', 'Console and probe support'] },
 { slug: 'fuel-piping', title: 'Fuel Piping & Mechanical Works', short: 'Pipework', description: 'Approved HDPE electro-fused piping, from the first trench to commissioning.', image: 'image56.jpg', capabilities: ['HDPE electro-fused products', 'Fill and vent lines', 'Trenching, testing and commissioning', 'Related mechanical works'] },
 { slug: 'tank-calibration', title: 'Tank Installation & Calibration', short: 'Tanks', description: 'Ultrasonic measurement and 3D laser scanning for accurate tank data.', image: 'image53.jpg', capabilities: ['Above-ground tank installation', 'Decommissioning of old tanks and pumps', 'Ultrasonic and 3D laser calibration', 'Depot bulkhead meter calibration'] },
 { slug: 'civil-works', title: 'Civil & Built Works', short: 'Construction', description: 'Retail fit-outs, station shops and civil works built around your operations.', image: 'image64.jpg', capabilities: ['Station shops and food outlets', 'Restaurant fit-outs', 'Canopies, finishes and external works', 'Recreational courts and facilities'] },
];
export const projects = [
 { slug: 'regional-tank-calibration', title: 'Regional Tank Calibration Campaign', country: 'Regional', client: '', category: 'Tank calibration', image: 'image53.jpg', description: 'A cross-border Ultrasonic Tank Laser Calibration Campaign across Kenya, Uganda and Tanzania, using 3D laser scanning and ultrasonic technology to capture storage tank volumetric data.', scope: ['Ultrasonic and laser volumetric surveys', 'Tank charts for stock control'], status: 'Active programme' },
 { slug: 'rubis-forecourt', title: 'Rubis Forecourt & Dispenser Works', country: 'Uganda', client: 'Rubis Energies', category: 'Dispensers', image: 'image17.jpg', description: 'Pump decommissioning at Rubis Kisenyi, Uganda, documented in the company profile.', scope: ['Pump decommissioning'], status: '' },
 { slug: 'total-eastern-bypass', title: 'TotalEnergies Pump Maintenance', country: 'Kenya', client: 'TotalEnergies', category: 'Maintenance', image: 'image16.jpg', description: 'Pump maintenance at TotalEnergies Eastern Bypass, Kenya.', scope: ['Pump maintenance'], status: '' },
 { slug: 'fuel-piping-installations', title: 'Fuel Piping Installations', country: 'Kenya', client: 'Rubis, East Africa Gas Oil, Lexo Energy & Galana Oil', category: 'Fuel piping', image: 'image56.jpg', description: 'Supply, installation and commissioning of approved HDPE electro-fused products, fill and vent lines, with pump commissioning and mechanical works.', scope: ['HDPE piping', 'Fill and vent lines', 'Pump installation and commissioning'], status: '' },
 { slug: 'kinyerezi-pump-installation', title: 'Kinyerezi Pump Installation', country: 'Tanzania', client: 'TotalEnergies', category: 'Dispensers', image: 'image14.jpg', description: 'Pump installation and commissioning at TotalEnergies Kinyerezi, Tanzania.', scope: ['Pump installation', 'Commissioning'], status: '' },
 { slug: 'java-house-fit-out', title: 'Java House Restaurant Fit-out', country: 'Kenya', client: 'Java House', category: 'Civil works', image: 'image64.jpg', description: 'Restaurant fit-out for Java House in Thika, Kenya.', scope: ['Restaurant fit-out'], status: '' },
];
export const products = [
 { slug: 'wayne-tokheim-dispensers', name: 'Wayne & Tokheim Dispensers', brand: 'Dover Fueling Solutions', category: 'Dispensers', image: 'image18.jpg', description: 'New retail fuel dispensers for new-build and refurbished forecourts, with installation, commissioning and warranty support.' },
 { slug: 'fusion-v', name: 'Fusion V', brand: 'Dover', category: 'Controllers', image: 'image26.jpg', description: 'Forecourt controller for station automation.' },
 { slug: 'fusion-v3', name: 'Fusion V3', brand: 'Dover', category: 'Controllers', image: 'image27.jpg', description: 'Forecourt controller for station automation.' },
 { slug: 'wayne-i-meter-2', name: 'Wayne i-meter 2', brand: 'Wayne', category: 'Metering', image: 'image20.jpg', description: 'Flow meter that measures fuel volume dispensed.' },
 { slug: 'computer-board', name: 'Computer Board', brand: 'Wayne', category: 'Electronics', image: 'image21.jpg', description: 'Main processor board that controls the dispenser.' },
 { slug: 'display-board', name: 'Display Board', brand: 'Wayne', category: 'Electronics', image: 'image22.jpg', description: 'Drives the price and volume displays.' },
 { slug: 'wayne-3g-keypad', name: 'Wayne 3G Keypad', brand: 'Wayne', category: 'Electronics', image: 'image23.jpg', description: 'Keypad for pump presets and functions.' },
 { slug: 'intelligence-pulser', name: 'Wayne Intelligence Pulser', brand: 'Wayne', category: 'Metering', image: 'image24.jpg', description: 'Converts meter rotation into precise volume pulses.' },
 { slug: 'solenoid-valve', name: 'Wayne Solenoid Valve', brand: 'Wayne', category: 'Hydraulics', image: 'image25.jpg', description: 'Opens and shuts product flow at the dispenser.' },
 { slug: 'pump-motor', name: 'Pump Motor', brand: '', category: 'Hydraulics', image: 'image28.jpg', description: 'Drives the dispenser pump unit.' },
 { slug: 'external-filter', name: 'External Filter', brand: '', category: 'Accessories', image: 'image29.jpg', description: 'Particulate filter protecting meters and nozzles.' },
 { slug: 'power-supply', name: 'Power Supply', brand: '', category: 'Electronics', image: 'image30.jpg', description: 'Regulated power for dispenser electronics.' },
 { slug: 'opw-nozzle', name: 'OPW Nozzle', brand: 'OPW', category: 'Nozzles & hoses', image: 'image31.jpg', description: 'Automatic fuel nozzle for retail dispensers.' },
 { slug: 'zva-nozzle', name: 'ZVA Nozzle', brand: 'ZVA', category: 'Nozzles & hoses', image: 'image32.jpg', description: 'Automatic fuel nozzle for dispensers.' },
 { slug: 'delivery-hose', name: 'Delivery Hose', brand: '', category: 'Nozzles & hoses', image: 'image34.jpg', description: 'Fuel-grade hose from dispenser to nozzle.' },
 { slug: 'pump-nozzle-hose-set', name: 'Pump-to-nozzle Hose Set', brand: '', category: 'Nozzles & hoses', image: 'image35.jpg', description: 'Hose with connecting fittings for the hose run.' },
 { slug: 'opw-breakaway', name: 'OPW Breakaway', brand: 'OPW', category: 'Nozzles & hoses', image: 'image36.jpg', description: 'Safety coupling that separates on drive-off.' },
 { slug: 'pcl-air-gauge', name: 'PCL Air Gauge', brand: 'PCL', category: 'Air equipment', image: 'image43.jpg', description: 'Digital tyre-inflation unit with preset pressure.' },
 { slug: 'air-water-separator', name: 'Air / Water Separator', brand: '', category: 'Air equipment', image: 'image44.jpg', description: 'Removes moisture from compressed air.' },
 { slug: 'nozzle-boot', name: 'Nozzle Boot', brand: '', category: 'Nozzles & hoses', image: 'image33.jpg', description: 'Protective boot and holster for the nozzle.' },
 { slug: 'opw-breakaway-joint', name: 'OPW Breakaway Joint', brand: 'OPW', category: 'Nozzles & hoses', image: 'image37.jpg', description: 'Inline breakaway joint for hose assemblies.' },
 { slug: 'zva-breakaway-swivel', name: 'ZVA Breakaway Swivel', brand: 'ZVA', category: 'Nozzles & hoses', image: 'image38.jpg', description: 'Swivel and breakaway coupling for the hose.' },
 { slug: 'speed-coupler-tail-piece', name: 'Speed Coupler & Tail Piece', brand: '', category: 'Accessories', image: 'image39.jpg', description: 'Quick-connect couplers for air and fluid lines.' },
 { slug: 'jubilee-clip', name: 'Jubilee Clip', brand: '', category: 'Accessories', image: 'image40.jpg', description: 'Steel hose clip for secure connections.' },
 { slug: 'air-hose', name: 'Air Hose', brand: '', category: 'Air equipment', image: 'image41.jpg', description: 'Durable hose for tyre-inflation equipment.' },
 { slug: 'twin-tyre-connector', name: 'Twin Tyre Connector', brand: '', category: 'Air equipment', image: 'image42.jpg', description: 'Inflates dual truck wheels together.' },
];
export const offices = [
 { country: 'Kenya', city: 'Ruiru', label: 'Head office', address: 'Cape Business Park, Godown 10, Exit 11, Junction of Thika Highway and Eastern Bypass, Ruiru, Kenya.', phone: '+254 100 254 002', email: 'info@nexgenfuelworks.com', map: 'image68.png' },
 { country: 'Uganda', city: 'Kampala', label: 'Regional office', address: 'Luzira Business Park, C4, Kyadondo Block 243, Plot 2490, Luzira, Nakawa Division, Kampala, Uganda.', phone: '+256 760 991 671', email: 'uganda@nexgenfuelworks.com', map: 'image69.png' },
 { country: 'Tanzania', city: 'Dar es Salaam', label: 'Regional office', address: 'Sophia House, Plot No. 74/3, Nyerere Road, Ilala District, Dar es Salaam, Tanzania.', phone: '+255 742 202 128', email: 'tanzania@nexgenfuelworks.com', map: 'image70.png' },
];
export const clients = ['Vivo Energy', 'TotalEnergies', 'Puma Energy', 'Oryx Energies', 'Rubis Energies'];
export const team = [
 { name: 'Beryl Kashara', role: 'Managing Director', image: 'image5.png', bio: 'Beryl Kashara is an Executive Managing Director and CFO with over 15 years of progressive leadership across the oil & gas, manufacturing, service and non-profit sectors. Holding an MBA and CPA (K), she combines corporate governance with operational management, ERP integrations, audit and risk frameworks across East Africa.' },
 { name: 'Femi Gichuki', role: 'Regional Operations Manager', image: 'image6.png', bio: 'Field delivery, scheduling and technical crews across the region.' },
 { name: 'Lilian Irungu', role: 'Head of Finance', image: 'image7.png', bio: 'Financial control, reporting and treasury for the group.' },
 { name: 'Doreen Marete', role: 'Regional HR Manager', image: 'image8.png', bio: 'People, payroll and statutory compliance across Kenya, Uganda and Tanzania.' },
 { name: 'Fredrick Mumbah', role: 'General Manager, Tanzania', image: 'image9.png', bio: 'Leads operations and client relationships in Tanzania.' },
 { name: 'Edwin Owona', role: 'Business Development Manager, Uganda', image: 'image10.png', bio: 'Grows the Uganda market and OMC partnerships.' },
 { name: 'Michael Magondu', role: 'Technical Excellence & Commercial Support Manager', image: 'image11.png', bio: 'Technical standards, parts supply and commercial support.' },
 { name: 'Gerald Okoth', role: 'Regional HSSE Manager', image: 'image12.png', bio: 'Health, safety, security and environmental standards on every site.' },
 { name: 'Peter Mamai', role: 'Regional Technical Manager', image: 'image13.png', bio: 'Technical leadership of installations, maintenance and field engineering.' },
];
export const values = ['Safety first', 'Technical excellence', 'Reliability', 'Innovation', 'Accuracy & integrity', 'Partnership'];
