// ============================================================================
// ADI PERFORMANCE — CENTRALIZED MOCK DATA STORE (LIVE-ALIGNED)
// Structured 1:1 with Laravel / Inertia.js models for seamless future migration.
// ============================================================================
window.ADI_DATA = {
  vehicleTypes: [
    { id: 'Car', label: 'Car', icon: '🚗' },
    { id: 'Truck', label: 'Truck', icon: '🚛' },
    { id: 'Motobike', label: 'Motobike', icon: '🏍️' },
    { id: 'Boat', label: 'Boat / Jet Ski', icon: '🚤' },
    { id: 'Agriculture', label: 'Agriculture', icon: '🚜' },
    { id: 'Bus', label: 'Bus', icon: '🚌' },
    { id: 'Quad', label: 'Quad', icon: '🛞' },
    { id: 'Construction', label: 'Construction', icon: '🏗️' }
  ],

  // 1. Vehicle Cascade (Type -> Brand -> Model -> Generation -> Engine -> ECU)
  vehicles: [
    {
      type: 'Car',
      brand: 'BMW',
      models: [
        {
          name: 'M3 / M4 (G80 / G82)',
          generations: [{
            name: '2021–2025 (LCI / Competition)',
            engines: [{
              name: '3.0L S58 Twin-Turbo I6', fuel: 'Petrol',
              stockHp: 510, stockNm: 650, stage1Hp: 640, stage1Nm: 780, stage2Hp: 690, stage2Nm: 840,
              ecus: ['Bosch MG1CS024 (FEMTO Unlock)', 'Bosch MG1CS201']
            }]
          }]
        },
        {
          name: '330d / 340i (G20)',
          generations: [{
            name: '2019–2024',
            engines: [
              { name: '3.0L B58 Turbo I6', fuel: 'Petrol', stockHp: 374, stockNm: 500, stage1Hp: 455, stage1Nm: 620, stage2Hp: 495, stage2Nm: 670, ecus: ['Bosch MG1CS024', 'Bosch MG1CS201'] },
              { name: '3.0L B57 Twin-Turbo Diesel', fuel: 'Diesel', stockHp: 286, stockNm: 650, stage1Hp: 350, stage1Nm: 760, stage2Hp: 380, stage2Nm: 810, ecus: ['Bosch MD1CP002'] }
            ]
          }]
        }
      ]
    },
    {
      type: 'Car',
      brand: 'Audi / VW Group',
      models: [
        {
          name: 'RS6 / RS7 (C8)',
          generations: [{
            name: '2020–2025',
            engines: [{ name: '4.0L TFSI V8 Biturbo', fuel: 'Petrol', stockHp: 600, stockNm: 800, stage1Hp: 740, stage1Nm: 980, stage2Hp: 795, stage2Nm: 1050, ecus: ['Bosch MG1CS008'] }]
          }]
        },
        {
          name: 'Golf 8 R / S3 (8Y)',
          generations: [{
            name: '2021–2025',
            engines: [{ name: '2.0L EA888 Evo4 TSI', fuel: 'Petrol', stockHp: 320, stockNm: 420, stage1Hp: 395, stage1Nm: 510, stage2Hp: 425, stage2Nm: 545, ecus: ['Continental Simos 19.6'] }]
          }]
        },
        {
          name: 'Golf 7.5 GTD / Passat 2.0 TDI',
          generations: [{
            name: '2017–2021',
            engines: [{ name: '2.0L TDI CR (EA288)', fuel: 'Diesel', stockHp: 184, stockNm: 380, stage1Hp: 225, stage1Nm: 455, stage2Hp: 245, stage2Nm: 485, ecus: ['Bosch EDC17C74', 'Delphi DCM6.2V'] }]
          }]
        }
      ]
    },
    {
      type: 'Car',
      brand: 'Mercedes-AMG',
      models: [{
        name: 'C63 / E63 S (W205 / W213)',
        generations: [{
          name: '2018–2023',
          engines: [{ name: '4.0L M177 V8 Biturbo', fuel: 'Petrol', stockHp: 510, stockNm: 700, stage1Hp: 615, stage1Nm: 850, stage2Hp: 670, stage2Nm: 920, ecus: ['Bosch MED17.7.5', 'Bosch MG1CP002'] }]
        }]
      }]
    },
    {
      type: 'Car',
      brand: 'Porsche',
      models: [{
        name: '911 Turbo S (992)',
        generations: [{
          name: '2020–2025',
          engines: [{ name: '3.8L Twin-Turbo Flat-6', fuel: 'Petrol', stockHp: 650, stockNm: 800, stage1Hp: 770, stage1Nm: 940, stage2Hp: 830, stage2Nm: 1010, ecus: ['Bosch MG1CP007'] }]
        }]
      }]
    },
    {
      type: 'Truck',
      brand: 'Scania / Volvo Trucks',
      models: [{
        name: 'R500 / FH16',
        generations: [{
          name: 'Euro 6 (2018–2025)',
          engines: [{ name: '13.0L / 16.1L D13 / DC13', fuel: 'Diesel', stockHp: 500, stockNm: 2550, stage1Hp: 580, stage1Nm: 2950, stage2Hp: 610, stage2Nm: 3100, ecus: ['Motorola EMS S8', 'TRW EMS2.4'] }]
        }]
      }]
    },
    {
      type: 'Motobike',
      brand: 'BMW Motorrad / Ducati',
      models: [{
        name: 'S1000RR / Panigale V4',
        generations: [{
          name: '2020–2025',
          engines: [{ name: '999cc / 1103cc Inline-4 / V4', fuel: 'Petrol', stockHp: 207, stockNm: 113, stage1Hp: 222, stage1Nm: 122, stage2Hp: 230, stage2Nm: 127, ecus: ['Bosch BMS-O / ME17.2.4'] }]
        }]
      }]
    },
    {
      type: 'Boat',
      brand: 'Sea-Doo / Yamaha Marine',
      models: [{
        name: 'RXP-X 300 / GP1800R',
        generations: [{
          name: '2021–2025',
          engines: [{ name: '1.6L Rotax ACE Supercharged', fuel: 'Petrol', stockHp: 300, stockNm: 245, stage1Hp: 335, stage1Nm: 275, stage2Hp: 360, stage2Nm: 295, ecus: ['Bosch ME17.8.5'] }]
        }]
      }]
    },
    {
      type: 'Agriculture',
      brand: 'New Holland / John Deere',
      models: [{
        name: 'T7 Series / 6R Series',
        generations: [{
          name: 'Tier 4B / Stage V',
          engines: [{ name: '6.7L FPT NEF6', fuel: 'Diesel', stockHp: 220, stockNm: 940, stage1Hp: 265, stage1Nm: 1120, stage2Hp: 285, stage2Nm: 1190, ecus: ['Bosch EDC17CV41 / MD1CE101'] }]
        }]
      }]
    },
    {
      type: 'Bus',
      brand: 'Mercedes-Benz / Iveco Bus',
      models: [{
        name: 'Tourismo / Crossway',
        generations: [{
          name: 'Euro 6',
          engines: [{ name: '10.7L OM470', fuel: 'Diesel', stockHp: 394, stockNm: 1900, stage1Hp: 445, stage1Nm: 2150, stage2Hp: 465, stage2Nm: 2250, ecus: ['Continental MCM2.1'] }]
        }]
      }]
    },
    {
      type: 'Quad',
      brand: 'Can-Am / Polaris',
      models: [{
        name: 'Maverick X3 Turbo RR',
        generations: [{
          name: '2020–2025',
          engines: [{ name: '900cc Rotax ACE Turbo', fuel: 'Petrol', stockHp: 200, stockNm: 185, stage1Hp: 235, stage1Nm: 215, stage2Hp: 260, stage2Nm: 240, ecus: ['Bosch MG1CA007'] }]
        }]
      }]
    },
    {
      type: 'Construction',
      brand: 'Caterpillar / JCB',
      models: [{
        name: '320 / JS220 Excavator',
        generations: [{
          name: 'Stage IV / V',
          engines: [{ name: '4.4L / 7.1L Turbo Diesel', fuel: 'Diesel', stockHp: 173, stockNm: 760, stage1Hp: 205, stage1Nm: 890, stage2Hp: 215, stage2Nm: 940, ecus: ['Bosch EDC17CV54 / Perkins'] }]
        }]
      }]
    }
  ],

  // 2. Full Live-Aligned File-Based Calibration Solutions (Paginated cleanly in UI)
  solutions: [
    { id: 'stage1', name: 'STAGE 1', cat: 'Performance', tokens: 10, desc: 'Dyno-calibrated boost, ignition & fueling on stock hardware.' },
    { id: 'stage2', name: 'STAGE 2', cat: 'Performance', tokens: 13, desc: 'Calibrated for downpipe, intercooler & high-flow intake.' },
    { id: 'stage3', name: 'STAGE 3', cat: 'Performance', tokens: 20, desc: 'Custom hybrid / big-turbo build with datalog revisions.' },
    { id: 'e85', name: 'E85 Conversion', cat: 'Performance', tokens: 10, desc: 'Flex-fuel / E85 ethanol cold-start & timing calibration.' },
    { id: 'dsg1', name: 'DSG / AUTOMATIC (STAGE 1)', cat: 'Transmission', tokens: 8, desc: 'Raised torque limiters, faster shifts & clamping pressure.' },
    { id: 'dsg2', name: 'DSG / AUTOMATIC (STAGE 2)', cat: 'Transmission', tokens: 10, desc: 'High-torque gearbox map for Stage 2/3 power builds.' },
    { id: 'dpf', name: 'DPF OFF', cat: 'Emissions', tokens: 4, desc: 'Particulate filter deactivation + regen/limp disable.' },
    { id: 'egr', name: 'EGR OFF', cat: 'Emissions', tokens: 4, desc: 'Exhaust gas recirculation valve closure & hysteresis off.' },
    { id: 'dpf_egr', name: 'DPF / EGR OFF', cat: 'Emissions', tokens: 6, desc: 'Combined DPF + EGR bundle calibration.' },
    { id: 'adblue', name: 'ADBLUE OFF', cat: 'Emissions', tokens: 5, desc: 'SCR / AdBlue countdown reset & dosing deactivation.' },
    { id: 'adblue_dpf_egr', name: 'ADBLUE / DPF / EGR OFF', cat: 'Emissions', tokens: 8, desc: 'Complete Euro 6 emissions package deactivation.' },
    { id: 'gpf', name: 'GPF / OPF OFF', cat: 'Emissions', tokens: 8, desc: 'Gasoline particulate filter delete without CEL.' },
    { id: 'decat', name: 'DECAT OFF', cat: 'Emissions', tokens: 4, desc: 'Cat efficiency monitor disable for race downpipes.' },
    { id: 'lambda', name: 'LAMBDA / O2 OFF', cat: 'Emissions', tokens: 3, desc: 'Secondary O2 lambda sensor deactivation.' },
    { id: 'nox', name: 'NOX OFF', cat: 'Emissions', tokens: 3, desc: 'NOx sensor fault & limp-mode removal.' },
    { id: 'evap', name: 'EVAP OFF', cat: 'Emissions', tokens: 4, desc: 'Evaporative emissions purge system disable.' },
    { id: 'swirl', name: 'SWIRL OFF', cat: 'Emissions', tokens: 4, desc: 'Intake swirl-flap actuator delete.' },
    { id: 'tva', name: 'TVA OFF', cat: 'Emissions', tokens: 4, desc: 'Throttle valve actuator fault & flap removal.' },
    { id: 'pop_bang', name: 'POP & BANG', cat: 'Motorsport', tokens: 7, desc: 'Sport-mode overrun crackle & exhaust pops.' },
    { id: 'als', name: 'ANTI LAG (ALS)', cat: 'Motorsport', tokens: 9, desc: 'Turbo spool retention during throttle lift.' },
    { id: 'launch', name: 'LAUNCH CONTROL', cat: 'Motorsport', tokens: 3, desc: 'Custom launch RPM & boost-build strategy.' },
    { id: 'hardcut', name: 'Hard Cut Limiter', cat: 'Motorsport', tokens: 5, desc: 'Crisp popcorn diesel rev-limiter cut.' },
    { id: 'revlimit', name: 'REV LIMIT', cat: 'Motorsport', tokens: 4, desc: 'Raised engine RPM cut ceiling.' },
    { id: 'rpmlimit', name: 'Rpm Limit (Stationary)', cat: 'Motorsport', tokens: 2, desc: 'Neutral / standstill rev limiter adjustment.' },
    { id: 'vmax', name: 'SPEED OFF (VMAX)', cat: 'Motorsport', tokens: 3, desc: 'Factory top-speed governor removal.' },
    { id: 'damos', name: 'Damos Or Mappack', cat: 'Diagnostics', tokens: 7, desc: 'WinOLS map pack / damos definition export.' },
    { id: 'dtc', name: 'DTC OFF', cat: 'Diagnostics', tokens: 2, desc: 'Targeted Diagnostic Trouble Code suppression.' },
    { id: 'immo', name: 'IMMO OFF', cat: 'EEPROM', tokens: 1, desc: 'Immobilizer bypass for ECU swap & standalone.' },
    { id: 'checksum', name: 'CORRECTION CHECKSUM EEP', cat: 'EEPROM', tokens: 1, desc: 'RSA / CRC32 EEPROM & flash checksum fix.' },
    { id: 'original', name: 'Original File Match', cat: 'EEPROM', tokens: 1, desc: 'Restore factory unmodified binary calibration.' },
    { id: 'hotstart', name: 'HOT START FIX', cat: 'Diagnostics', tokens: 3, desc: 'VAG TDI warm-crank injection map fix.' },
    { id: 'coldstart', name: 'COLD START OFF', cat: 'Diagnostics', tokens: 5, desc: 'Disable noisy secondary-air cold-start cycle.' },
    { id: 'startstop', name: 'START & STOP OFF', cat: 'Diagnostics', tokens: 4, desc: 'Permanent auto start/stop deactivation.' },
    { id: 'maf', name: 'MAF OFF', cat: 'Diagnostics', tokens: 4, desc: 'Mass Airflow sensor delete (Speed-Density mode).' },
    { id: 'boost_sens', name: 'BOOST SENSOR', cat: 'Diagnostics', tokens: 3, desc: '3-bar / 4-bar upgraded MAP sensor scaling.' },
    { id: 'exhaust_flap', name: 'EXHAUST FLAP VALVE', cat: 'Diagnostics', tokens: 3, desc: 'Valvetronic exhaust flap open/delete.' },
    { id: 'readiness', name: 'READINESS CALIBRATION', cat: 'Diagnostics', tokens: 3, desc: 'Force OBD-II readiness monitors ready.' },
    { id: 'limp', name: 'Limp Mode Disable', cat: 'Diagnostics', tokens: 4, desc: 'Remove power-derate limp restrictions.' },
    { id: 'act', name: 'Cylinder on Demand (ACT)', cat: 'Diagnostics', tokens: 8, desc: 'Disable cylinder deactivation for smooth V8/I4.' },
    { id: 'ags', name: 'Active Grill Shutter', cat: 'Diagnostics', tokens: 4, desc: 'Disable broken active radiator shutter codes.' }
  ],

  // 3. Original ECU Files Directory
  originalFiles: [
    { id: 'ORI-9921', brand: 'BMW', model: 'M4 Competition G82', engine: '3.0 S58', ecu: 'Bosch MG1CS024', hw: '00007E8A', sw: '00009B42', size: '8.0 MB', tool: 'AutoTuner' },
    { id: 'ORI-8840', brand: 'Audi', model: 'RS6 C8 4.0 TFSI', engine: '4.0 V8', ecu: 'Bosch MG1CS008', hw: '4K0907551A', sw: '0004', size: '8.0 MB', tool: 'KESS3' },
    { id: 'ORI-7712', brand: 'Volkswagen', model: 'Golf 8 R 2.0 TSI', engine: 'EA888 Evo4', ecu: 'Simos 19.6', hw: '5H0907115B', sw: '0009', size: '4.0 MB', tool: 'AutoTuner' },
    { id: 'ORI-6503', brand: 'Mercedes-AMG', model: 'C63 S W205', engine: '4.0 M177', ecu: 'Bosch MED17.7.5', hw: '1779010500', sw: '1779028900', size: '4.0 MB', tool: 'Flex' },
    { id: 'ORI-5419', brand: 'Volkswagen', model: 'Passat B8 2.0 TDI', engine: 'EA288', ecu: 'Bosch EDC17C74', hw: '04L907309P', sw: '4912', size: '4.0 MB', tool: 'AutoTuner' },
    { id: 'ORI-4390', brand: 'Porsche', model: '911 Turbo S 992', engine: '3.8 Flat-6', ecu: 'Bosch MG1CP007', hw: '992907306', sw: '0012', size: '8.0 MB', tool: 'AutoTuner' },
    { id: 'ORI-3211', brand: 'BMW', model: '330d G20', engine: '3.0 B57', ecu: 'Bosch MD1CP002', hw: '00005D12', sw: '00007C10', size: '8.0 MB', tool: 'KESS3' },
    { id: 'ORI-2188', brand: 'Mercedes-AMG', model: 'A45 S W177', engine: '2.0 M139', ecu: 'Bosch MG1CP002', hw: '1399010200', sw: '1399024100', size: '8.0 MB', tool: 'Flex' }
  ],

  // 4. Token Credit Packs & Live Annual Subscriptions
  tokenPacks: [
    { id: 'pack-1', tokens: 1, priceEur: 10, priceDzd: 2400, save: null, tag: 'SINGLE FILE' },
    { id: 'pack-10', tokens: 10, priceEur: 90, priceDzd: 21500, save: 'Save €10', tag: 'STARTER' },
    { id: 'pack-50', tokens: 50, priceEur: 450, priceDzd: 105000, save: 'Save €50', tag: 'WORKSHOP', popular: true },
    { id: 'pack-100', tokens: 100, priceEur: 900, priceDzd: 205000, save: 'Save €100', tag: 'PRO TUNER' },
    { id: 'pack-200', tokens: 200, priceEur: 1750, priceDzd: 395000, save: 'Save €250', tag: 'DYNO LAB' },
    { id: 'pack-400', tokens: 400, priceEur: 3500, priceDzd: 780000, save: 'Save €500', tag: 'ENTERPRISE' }
  ],

  subscriptions: [
    {
      id: 'sub-essential',
      name: 'ESSENTIAL',
      priceEur: 650,
      monthlyEq: '€54.17 / month',
      period: '/year',
      badge: 'ANNUAL PLAN',
      dailyUploads: 5,
      dailyOri: 5,
      dailyAbs: 0,
      serviceCount: 14,
      includedServices: [
        'Desktop Application Access (Unlimited)', 'DTC Customization (10/day)', 'DPF OFF', 'EGR OFF',
        'AdBlue / SCR OFF', 'O2 / Lambda OFF', 'Swirl Flaps OFF', 'TVA / Throttle OFF',
        'EVAP OFF', 'MAF Sensor OFF', 'Hot Start Fix', 'Cold Start Noise Fix',
        'Torque Monitoring OFF', 'Readiness Monitors Calibration'
      ],
      features: [
        'Desktop Application Access (Unlimited)',
        'DTC Customization (10/day)',
        'Daily Tuning File Uploads (5/day)',
        'Factory Original File Downloads (5/day)',
        '14 Unlimited ECU Services (DPF, EGR, AdBlue, O2, Swirl, TVA...)'
      ]
    },
    {
      id: 'sub-advanced',
      name: 'ADVANCED',
      priceEur: 950,
      monthlyEq: '€79.17 / month',
      period: '/year',
      badge: 'MOST POPULAR',
      popular: true,
      dailyUploads: 10,
      dailyOri: 5,
      dailyAbs: 0,
      serviceCount: 23,
      includedServices: [
        'Desktop Application Access (Unlimited)', 'DTC Customization (Unlimited)', 'DPF OFF', 'EGR OFF',
        'AdBlue / SCR OFF', 'GPF / OPF OFF', 'POP & BANG / Burble', 'IMMO OFF',
        'NOx Sensor OFF', 'Start / Stop OFF', 'O2 / Lambda OFF', 'Swirl Flaps OFF',
        'TVA / Throttle OFF', 'EVAP / Cat OFF', 'MAF Sensor OFF', 'Cylinder Deactivation OFF',
        'VMAX Speed Limiter OFF', 'Glow Plug / Exhaust Flap OFF', 'Torque Monitoring OFF', 'Sap / Secondary Air OFF',
        'Exhaust Gas Temp OFF', 'AdBlue Level Fix', 'Readiness Calibration'
      ],
      features: [
        'Desktop Application Access (Unlimited)',
        'DTC Customization (Unlimited)',
        'Daily Tuning File Uploads (10/day)',
        'Factory Original File Downloads (5/day)',
        '23 Unlimited ECU Services (+ GPF/OPF, POP & BANG, IMMO, NOx, Start&Stop...)'
      ]
    },
    {
      id: 'sub-ultimate',
      name: 'ULTIMATE',
      priceEur: 1795,
      monthlyEq: '€149.58 / month',
      period: '/year',
      badge: 'FULL WORKSHOP',
      dailyUploads: 15,
      dailyOri: 10,
      dailyAbs: 3,
      serviceCount: 37,
      includedServices: [
        'ABS / ESP Code Generator (3/day)', 'Desktop Application Access (Unlimited)', 'DTC Customization (Unlimited)',
        'Stage 1 / 2 / 3 Priority Queue', 'Launch Control', 'Hard Cut / Popcorn Limiter', 'Rev Limiter Calibration',
        'ACT / Cylinder On Demand OFF', 'DPF OFF', 'EGR OFF', 'AdBlue / SCR OFF', 'GPF / OPF OFF',
        'POP & BANG / Crackle', 'IMMO OFF', 'NOx Sensor OFF', 'Start / Stop OFF',
        'O2 / Lambda OFF', 'Swirl Flaps OFF', 'TVA / Throttle OFF', 'EVAP / Cat OFF',
        'MAF Sensor OFF', 'VMAX Speed Limiter OFF', 'Hot Start Fix', 'Cold Start Fix'
      ],
      features: [
        'ABS Code Generator (3/day)',
        'Desktop Application Access (Unlimited)',
        'Daily Tuning File Uploads (15/day)',
        'Factory Original File Downloads (10/day)',
        '37 Unlimited ECU Services (+ Launch Control, Hard Cut, Rev Limit, ACT...)'
      ]
    }
  ],

  // 5. Exact 13 Live Tuning Hardware & Bench Cable Products
  tools: [
    { id: 'autotuner-master', name: 'AUTOTUNER — Master', category: 'AutoTuner', priceEur: 4900, badge: 'OFFICIAL DEALER', stock: 'In Stock (Staoueli)', short: 'Master OBD, Bench & Boot ECU/TCU programmer with lifetime free updates & zero annual fees.', specs: ['Master Unencrypted Reads', 'OBD / Bench / Boot Tricore', 'Zero Annual Subscription'] },
    { id: 'autotuner-slave', name: 'AUTOTUNER — Slave', category: 'AutoTuner', priceEur: 2900, badge: 'ADI NETWORK', stock: 'In Stock (Staoueli)', short: 'Pre-linked to ADI Performance Master server with rapid encrypted calibration turnaround.', specs: ['Linked to ADI Master Server', 'Zero Annual Subscription', 'Includes Priority File Queue'] },
    { id: 'at-silicone-case', name: 'AT Silicone Case', category: 'Accessories', priceEur: 49, badge: 'ACCESSORY', stock: 'In Stock', short: 'Heavy-duty protective silicone sleeve for AutoTuner interface in workshop conditions.', specs: ['Shock-absorbent matte finish', 'Precision port cutouts'] },
    { id: 'cable-bmw-mdg1', name: 'Bench Cable — BMW MDG1', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct plug-and-play bench harness for BMW Bosch MD1/MG1 ECUs.', specs: ['AutoTuner OEM Pinout', 'Gold-plated ECU terminals'] },
    { id: 'cable-bmw-mevd1', name: 'Bench Cable — BMW MEVD17', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct bench harness for BMW Bosch MEVD17.2.x N20/N55/S55 ECUs.', specs: ['AutoTuner OEM Pinout', 'Plug & Play'] },
    { id: 'cable-mb-md1cp001', name: 'Bench Cable — Mercedes MD1CP001', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct bench harness for Mercedes-Benz Bosch MD1CP001 diesel ECUs.', specs: ['AutoTuner OEM Pinout', 'Plug & Play'] },
    { id: 'cable-mb-mg1cp002', name: 'Bench Cable — Mercedes MG1CP002', category: 'Bench Cables', priceEur: 98, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct bench harness for Mercedes-AMG Bosch MG1CP002 petrol ECUs.', specs: ['AutoTuner OEM Pinout', 'Plug & Play'] },
    { id: 'cable-nh-md1ce101', name: 'Bench Cable — New Holland MD1CE101', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct agricultural bench harness for New Holland / FPT MD1CE101 ECUs.', specs: ['AutoTuner OEM Pinout', 'Heavy-duty sleeve'] },
    { id: 'cable-psa-md1cs003', name: 'Bench Cable — PSA MD1CS003', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct bench harness for Peugeot / Citroën / DS Bosch MD1CS003 ECUs.', specs: ['AutoTuner OEM Pinout', 'Plug & Play'] },
    { id: 'cable-ren-md1cs006', name: 'Bench Cable — Renault MD1CS006', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct bench harness for Renault / Dacia / Nissan Bosch MD1CS006 ECUs.', specs: ['AutoTuner OEM Pinout', 'Plug & Play'] },
    { id: 'cable-toy-denso', name: 'Bench Cable — Toyota Denso Gen3', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct bench harness for Toyota / Lexus Denso Gen3 NEC/Renesas ECUs.', specs: ['AutoTuner OEM Pinout', 'Plug & Play'] },
    { id: 'cable-vag-md1cp004', name: 'Bench Cable — VAG MD1CP004', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct bench harness for Audi / VW / Porsche 3.0 TDI MD1CP004 ECUs.', specs: ['AutoTuner OEM Pinout', 'Plug & Play'] },
    { id: 'cable-vag-md1cs004', name: 'Bench Cable — VAG MD1CS004 & MG1CS001', category: 'Bench Cables', priceEur: 109, badge: 'BENCH CABLE', stock: 'In Stock', short: 'Direct bench harness for VAG 2.0 TDI MD1CS004 & TSI MG1CS001/111 ECUs.', specs: ['AutoTuner OEM Pinout', 'Plug & Play'] }
  ],

  // 6. ABS Long Coding Modules
  absModules: [
    { id: 'mk60ec1', brand: 'VW / Audi / Seat / Skoda', module: 'Bosch ESP MK60EC1 (1K0 907 379)', serialHint: '1K0907379BE / BJ / BL', baseCode: '113B400D092500FF880D02E9901C0041300800' },
    { id: 'mk100', brand: 'VW / Audi MQB', module: 'Continental MK100 ESP (5Q0 907 379)', serialHint: '5Q0907379CK / 5Q0614517', baseCode: '01FA6B9A34220B730379060641C52980562C90' },
    { id: 'bosch90', brand: 'Audi MLB / B8.5', module: 'Bosch ESP8 / ESP9 (8K0 907 379)', serialHint: '8K0907379CA / 8R0907379', baseCode: '16550C01189801020042009C106800' }
  ],

  // 7. Dummy Client Account Data
  account: {
    user: {
      firstName: 'Yacine',
      lastName: 'Benali',
      email: 'yacine.motorsport@adi-client.dz',
      phone: '+213 550 42 19 88',
      workshop: 'Apex Garage Algiers',
      tokens: 46,
      hardwareId: 'AT-M-9482-DZ',
      subscription: 'ADVANCED Annual (€950/yr — Active)'
    },
    waitingFiles: [
      { id: 'ORD-4092', vehicle: 'BMW M4 Competition (G82)', ecu: 'Bosch MG1CS024', solutions: ['STAGE 2', 'SPEED OFF (VMAX)', 'POP & BANG'], tokens: 23, uploadedAt: '12 mins ago', status: 'In Calibration' },
      { id: 'ORD-4091', vehicle: 'Audi RS6 C8 4.0 TFSI', ecu: 'Bosch MG1CS008', solutions: ['STAGE 1', 'DSG / AUTOMATIC (STAGE 1)'], tokens: 18, uploadedAt: '24 mins ago', status: 'Queued' }
    ],
    finishedFiles: [
      { id: 'ORD-4087', vehicle: 'VW Golf 8 R (EA888 Evo4)', ecu: 'Simos 19.6', solutions: ['STAGE 1', 'SPEED OFF (VMAX)'], tokens: 13, completedAt: '2026-12-12 16:40', file: 'Golf8R_Simos19_ADI_Stg1.bin' },
      { id: 'ORD-4079', vehicle: 'Passat B8 2.0 TDI', ecu: 'EDC17C74', solutions: ['STAGE 1', 'DPF / EGR OFF'], tokens: 16, completedAt: '2026-12-10 11:15', file: 'Passat_EDC17C74_ADI_Stg1_DPF_EGR.bin' },
      { id: 'ORD-4064', vehicle: 'Mercedes C63 S W205', ecu: 'MED17.7.5', solutions: ['STAGE 2', 'ANTI LAG (ALS)'], tokens: 22, completedAt: '2026-12-06 18:05', file: 'C63S_MED1775_ADI_Stg2_ALS.bin' }
    ],
    transactions: [
      { id: 'TX-9012', date: '2026-12-11', desc: 'Purchased 50 Token Bundle (Chargily)', delta: '+50 Tokens', amount: '105,000 DZD' },
      { id: 'TX-9011', date: '2026-12-12', desc: 'File Service ORD-4087 (Golf 8 R)', delta: '-13 Tokens', amount: '—' },
      { id: 'TX-9008', date: '2026-12-10', desc: 'File Service ORD-4079 (Passat TDI)', delta: '-16 Tokens', amount: '—' }
    ]
  },

  // 8. Multilingual UI Labels (EN / FR / AR / ES / DE)
  i18n: {
    en: { navHome: 'Home', navChiptuning: 'File Service', navOriginal: 'Original Files', navPricing: 'Pricing', navTools: 'Tools Shop', navAbs: 'ABS Coding', navAbout: 'About', navAccount: 'Portal', ctaBook: 'Open File Service', ctaGetStarted: 'Sign In' },
    fr: { navHome: 'Accueil', navChiptuning: 'Service Fichiers', navOriginal: 'Fichiers Origine', navPricing: 'Tarifs', navTools: 'Outils', navAbs: 'Codage ABS', navAbout: 'À propos', navAccount: 'Portail', ctaBook: 'Envoyer un Fichier', ctaGetStarted: 'Connexion' },
    ar: { navHome: 'الرئيسية', navChiptuning: 'خدمة الملفات', navOriginal: 'الملفات الأصلية', navPricing: 'الأسعار', navTools: 'أدوات البرمجة', navAbs: 'تشفير ABS', navAbout: 'من نحن', navAccount: 'حسابي', ctaBook: 'إرسال ملف', ctaGetStarted: 'تسجيل الدخول' },
    es: { navHome: 'Inicio', navChiptuning: 'Servicio Archivos', navOriginal: 'Archivos Originales', navPricing: 'Precios', navTools: 'Herramientas', navAbs: 'Codificación ABS', navAbout: 'Nosotros', navAccount: 'Portal', ctaBook: 'Enviar Archivo', ctaGetStarted: 'Iniciar Sesión' },
    de: { navHome: 'Startseite', navChiptuning: 'Dateiservice', navOriginal: 'Originaldateien', navPricing: 'Preise', navTools: 'Werkzeuge', navAbs: 'ABS-Codierung', navAbout: 'Über uns', navAccount: 'Portal', ctaBook: 'Datei senden', ctaGetStarted: 'Anmelden' }
  }
};
