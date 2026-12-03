import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  SafeAreaView,
  Dimensions,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(true);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [currentUser, setCurrentUser] = useState('Guest');

  // Navigation state
  const [activeTab, setActiveTab] = useState('home'); // home, basic, scientific, interest, loan, land, formulas

  // --- Calculator States ---
  // 1. Basic Calculator
  const [basicDisplay, setBasicDisplay] = useState('0');
  const [basicEquation, setBasicEquation] = useState('');

  // 2. Scientific Calculator
  const [sciDisplay, setSciDisplay] = useState('0');
  const [sciAngleMode, setSciAngleMode] = useState('DEG'); // DEG or RAD

  // 3. Interest Calculator
  const [intPrincipal, setIntPrincipal] = useState('100000');
  const [intRate, setIntRate] = useState('8.5');
  const [intTime, setIntTime] = useState('5');
  const [intType, setIntType] = useState('simple'); // simple, compound, sip
  const [intResult, setIntResult] = useState(null);

  // 4. Loan Calculator
  const [loanAmount, setLoanAmount] = useState('500000');
  const [loanRate, setLoanRate] = useState('7.5');
  const [loanTenure, setLoanTenure] = useState('20'); // years
  const [loanResult, setLoanResult] = useState(null);

  // 5. Land & Area Calculator
  const [landValue, setLandValue] = useState('1000');
  const [landFromUnit, setLandFromUnit] = useState('sqft');
  const [landToUnit, setLandToUnit] = useState('acres');
  const [landResult, setLandResult] = useState(null);

  // 6. Student Math Formulas (Class 1-10)
  const [selectedClass, setSelectedClass] = useState('class6-8');
  const [selectedFormula, setSelectedFormula] = useState(null);
  const [formulaInputs, setFormulaInputs] = useState({});
  const [formulaResult, setFormulaResult] = useState(null);

  // --- Auth Handlers ---
  const handleAuthSubmit = () => {
    if (authMode === 'login') {
      if (!email || !password) {
        alert('Please enter email and password');
        return;
      }
      setCurrentUser(email.split('@')[0] || 'User');
    } else {
      if (!name || !email || !password) {
        alert('Please fill all fields');
        return;
      }
      setCurrentUser(name);
    }
    setIsAuthenticated(true);
    setShowAuthModal(false);
  };

  const handleSkipAuth = () => {
    setCurrentUser('Guest User');
    setIsAuthenticated(true);
    setShowAuthModal(false);
  };

  // --- Basic Calculator Logic ---
  const handleBasicPress = (val) => {
    if (val === 'C') {
      setBasicDisplay('0');
      setBasicEquation('');
    } else if (val === '=') {
      try {
        const sanitized = basicEquation.replace(/×/g, '*').replace(/÷/g, '/');
        const res = eval(sanitized || basicDisplay);
        setBasicDisplay(String(res));
        setBasicEquation(basicEquation + ' = ' + res);
      } catch (e) {
        setBasicDisplay('Error');
      }
    } else {
      if (basicDisplay === '0' && !['+', '-', '×', '÷', '.'].includes(val)) {
        setBasicDisplay(val);
        setBasicEquation(val);
      } else {
        setBasicDisplay(basicDisplay + val);
        setBasicEquation(basicEquation + val);
      }
    }
  };

  // --- Scientific Calculator Logic ---
  const handleSciPress = (val) => {
    if (val === 'C') {
      setSciDisplay('0');
    } else if (val === '=') {
      try {
        let expr = sciDisplay
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/π/g, Math.PI)
          .replace(/e/g, Math.E);

        // handle functions
        expr = expr.replace(/sin\(/g, sciAngleMode === 'DEG' ? 'Math.sin(Math.PI/180*' : 'Math.sin(');
        expr = expr.replace(/cos\(/g, sciAngleMode === 'DEG' ? 'Math.cos(Math.PI/180*' : 'Math.cos(');
        expr = expr.replace(/tan\(/g, sciAngleMode === 'DEG' ? 'Math.tan(Math.PI/180*' : 'Math.tan(');
        expr = expr.replace(/log\(/g, 'Math.log10(');
        expr = expr.replace(/ln\(/g, 'Math.log(');
        expr = expr.replace(/√\(/g, 'Math.sqrt(');

        const res = eval(expr);
        setSciDisplay(String(res));
      } catch (e) {
        setSciDisplay('Error');
      }
    } else {
      if (sciDisplay === '0' && !['+', '-', '×', '÷', '.', '('].includes(val)) {
        setSciDisplay(val);
      } else {
        setSciDisplay(sciDisplay + val);
      }
    }
  };

  const handleSciFunction = (func) => {
    if (sciDisplay === '0') {
      setSciDisplay(func + '(');
    } else {
      setSciDisplay(sciDisplay + func + '(');
    }
  };

  // --- Interest Calculator Logic ---
  const calculateInterest = () => {
    const p = parseFloat(intPrincipal) || 0;
    const r = parseFloat(intRate) || 0;
    const t = parseFloat(intTime) || 0;

    if (intType === 'simple') {
      const interest = (p * r * t) / 100;
      const total = p + interest;
      setIntResult({ interest: interest.toFixed(2), total: total.toFixed(2), type: 'Simple Interest' });
    } else if (intType === 'compound') {
      // Compounded annually
      const total = p * Math.pow(1 + r / 100, t);
      const interest = total - p;
      setIntResult({ interest: interest.toFixed(2), total: total.toFixed(2), type: 'Compound Interest (Annual)' });
    } else if (intType === 'sip') {
      // Monthly SIP calculation: M = P × ({[1 + i]^n - 1} / i) × (1 + i)
      const monthlyRate = r / 12 / 100;
      const months = t * 12;
      const invested = p * months; // here p is monthly investment
      const total = p * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      const returns = total - invested;
      setIntResult({ invested: invested.toFixed(2), returns: returns.toFixed(2), total: total.toFixed(2), type: 'SIP Investment' });
    }
  };

  // --- Loan Calculator Logic ---
  const calculateLoan = () => {
    const principal = parseFloat(loanAmount) || 0;
    const annualRate = parseFloat(loanRate) || 0;
    const years = parseFloat(loanTenure) || 0;

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    if (monthlyRate === 0) {
      const emi = principal / months;
      setLoanResult({ emi: emi.toFixed(2), totalPayment: principal.toFixed(2), totalInterest: '0.00' });
      return;
    }

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setLoanResult({
      emi: emi.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    });
  };

  // --- Land & Area Measurement Logic ---
  const conversionRates = {
    sqft: 1,
    sqm: 10.7639,
    sqyd: 9,
    acres: 43560,
    hectares: 107639,
    bigha: 27225, // Standard approx in sqft
    guntha: 1089,
    kanal: 5445,
  };

  const calculateLand = () => {
    const val = parseFloat(landValue) || 0;
    const valInSqFt = val * (conversionRates[landFromUnit] || 1);
    const convertedVal = valInSqFt / (conversionRates[landToUnit] || 1);

    setLandResult({
      converted: convertedVal.toFixed(4),
      sqft: valInSqFt.toFixed(2),
      sqm: (valInSqFt / conversionRates.sqm).toFixed(2),
      acres: (valInSqFt / conversionRates.acres).toFixed(4),
      hectares: (valInSqFt / conversionRates.hectares).toFixed(4),
    });
  };

  // --- Student Math Formulas (Class 1 to 10) ---
  const mathFormulas = [
    { id: 'rect', title: 'Rectangle Area & Perimeter', class: 'Class 3-6', inputs: ['Length', 'Breadth'], formula: 'Area = L × B, Perimeter = 2(L + B)' },
    { id: 'circle', title: 'Circle Area & Circumference', class: 'Class 5-8', inputs: ['Radius'], formula: 'Area = πr², Circumference = 2πr' },
    { id: 'triangle', title: 'Triangle Area (Base & Height)', class: 'Class 4-7', inputs: ['Base', 'Height'], formula: 'Area = ½ × Base × Height' },
    { id: 'pythagoras', title: 'Pythagoras Theorem (Hypotenuse)', class: 'Class 7-10', inputs: ['Perpendicular (a)', 'Base (b)'], formula: 'Hypotenuse (c) = √(a² + b²)' },
    { id: 'quadratic', title: 'Quadratic Equation Roots (ax² + bx + c = 0)', class: 'Class 10', inputs: ['a', 'b', 'c'], formula: 'Roots = (-b ± √(b² - 4ac)) / 2a' },
    { id: 'percentage', title: 'Percentage Calculator', class: 'Class 5-8', inputs: ['Part Value', 'Total Value'], formula: '(Part / Total) × 100' },
    { id: 'speed', title: 'Speed, Distance, Time', class: 'Class 6-8', inputs: ['Distance', 'Time'], formula: 'Speed = Distance / Time' },
    { id: 'arithmetic_prog', title: 'AP - nth Term (a + (n-1)d)', class: 'Class 10', inputs: ['First Term (a)', 'Common Diff (d)', 'n (term no.)'], formula: 'Term = a + (n - 1)d' },
  ];

  const calculateFormula = (id) => {
    const vals = formulaInputs[id] || {};
    try {
      if (id === 'rect') {
        const l = parseFloat(vals[0]) || 0;
        const b = parseFloat(vals[1]) || 0;
        setFormulaResult(`Area = ${l * b} sq units, Perimeter = ${2 * (l + b)} units`);
      } else if (id === 'circle') {
        const r = parseFloat(vals[0]) || 0;
        const area = Math.PI * r * r;
        const circ = 2 * Math.PI * r;
        setFormulaResult(`Area = ${area.toFixed(2)}, Circumference = ${circ.toFixed(2)}`);
      } else if (id === 'triangle') {
        const base = parseFloat(vals[0]) || 0;
        const height = parseFloat(vals[1]) || 0;
        setFormulaResult(`Area = ${(0.5 * base * height).toFixed(2)} sq units`);
      } else if (id === 'pythagoras') {
        const a = parseFloat(vals[0]) || 0;
        const b = parseFloat(vals[1]) || 0;
        const c = Math.sqrt(a * a + b * b);
        setFormulaResult(`Hypotenuse (c) = ${c.toFixed(2)}`);
      } else if (id === 'quadratic') {
        const a = parseFloat(vals[0]) || 1;
        const b = parseFloat(vals[1]) || 0;
        const c = parseFloat(vals[2]) || 0;
        const discriminant = b * b - 4 * a * c;
        if (discriminant >= 0) {
          const root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
          const root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
          setFormulaResult(`Root 1 = ${root1.toFixed(2)}, Root 2 = ${root2.toFixed(2)}`);
        } else {
          setFormulaResult(`Complex Roots (Discriminant < 0)`);
        }
      } else if (id === 'percentage') {
        const part = parseFloat(vals[0]) || 0;
        const total = parseFloat(vals[1]) || 1;
        const pct = (part / total) * 100;
        setFormulaResult(`${pct.toFixed(2)}%`);
      } else if (id === 'speed') {
        const dist = parseFloat(vals[0]) || 0;
        const time = parseFloat(vals[1]) || 1;
        setFormulaResult(`Speed = ${(dist / time).toFixed(2)} units/time`);
      } else if (id === 'arithmetic_prog') {
        const a = parseFloat(vals[0]) || 0;
        const d = parseFloat(vals[1]) || 0;
        const n = parseFloat(vals[2]) || 1;
        const term = a + (n - 1) * d;
        setFormulaResult(`nth Term = ${term}`);
      }
    } catch (e) {
      setFormulaResult('Calculation Error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#1e1b4b" barStyle="light-content" />

      {/* Auth Modal Popup */}
      <Modal visible={showAuthModal} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🧮 Ultimate Calculator Hub</Text>
            <Text style={styles.modalSubtitle}>
              {authMode === 'login' ? 'Welcome Back! Please login.' : 'Create your account to save calculations.'}
            </Text>

            {authMode === 'signup' && (
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor="#9ca3af"
                value={name}
                onChangeText={setName}
              />
            )}

            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.primaryButton} onPress={handleAuthSubmit}>
              <Text style={styles.primaryButtonText}>
                {authMode === 'login' ? 'Login' : 'Sign Up'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
            >
              <Text style={styles.secondaryButtonText}>
                {authMode === 'login' ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.skipButton} onPress={handleSkipAuth}>
              <Text style={styles.skipButtonText}>Continue as Guest</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Calculator Hub Pro</Text>
          <Text style={styles.headerSubtitle}>Hello, {currentUser}</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn} onPress={() => setShowAuthModal(true)}>
          <Text style={styles.profileBtnText}>Account</Text>
        </TouchableOpacity>
      </View>

      {/* Navigation Tabs */}
      <View style={styles.navBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            { id: 'home', label: '🏠 Home' },
            { id: 'basic', label: '🔢 Basic' },
            { id: 'scientific', label: '🔬 Scientific' },
            { id: 'interest', label: '📈 Interest' },
            { id: 'loan', label: '💸 Loan / EMI' },
            { id: 'land', label: '📐 Land / Area' },
            { id: 'formulas', label: '📚 Class 1-10 Math' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.navTab, activeTab === tab.id && styles.activeNavTab]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={[styles.navTabText, activeTab === tab.id && styles.activeNavTabText]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Content Body */}
      <View style={styles.body}>
        {/* HOME SCREEN */}
        {activeTab === 'home' && (
          <ScrollView contentContainerStyle={styles.homeContainer}>
            <Text style={styles.welcomeBanner}>🚀 All-in-One Professional Calculator Suite</Text>
            <Text style={styles.homeDesc}>
              Explore our comprehensive suite of calculators designed for students, engineers, landowners, and financial planning.
            </Text>

            <View style={styles.gridContainer}>
              {[
                { id: 'basic', title: 'Basic Calculator', desc: 'Standard arithmetic calculations', icon: '🔢', color: '#3b82f6' },
                { id: 'scientific', title: 'BTech Scientific', desc: 'Trig, Log, Exponentials & Algebra', icon: '🔬', color: '#8b5cf6' },
                { id: 'interest', title: 'Interest Calculator', desc: 'Simple, Compound & SIP Returns', icon: '📈', color: '#10b981' },
                { id: 'loan', title: 'Loan & EMI Calculator', desc: 'Home, Car & Personal Loans', icon: '💸', color: '#f59e0b' },
                { id: 'land', title: 'Land Measurement', desc: 'SqFt, Acres, Bigha, Hectares & more', icon: '📐', color: '#ec4899' },
                { id: 'formulas', title: 'Class 1-10 Math Formulas', desc: 'Interactive formulas & geometry solver', icon: '📚', color: '#06b6d4' },
              ].map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.card, { borderLeftColor: item.color }]}
                  onPress={() => setActiveTab(item.id)}
                >
                  <Text style={styles.cardIcon}>{item.icon}</Text>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardDesc}>{item.desc}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

        {/* BASIC CALCULATOR */}
        {activeTab === 'basic' && (
          <View style={styles.calcContainer}>
            <View style={styles.displayBox}>
              <Text style={styles.equationText}>{basicEquation}</Text>
              <Text style={styles.displayText}>{basicDisplay}</Text>
            </View>
            <View style={styles.keypad}>
              {['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='].map(
                (btn, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.key,
                      ['÷', '×', '-', '+', '='].includes(btn) && styles.opKey,
                      btn === 'C' && styles.clearKey,
                      btn === '=' && styles.equalsKey,
                    ]}
                    onPress={() => handleBasicPress(btn)}
                  >
                    <Text
                      style={[
                        styles.keyText,
                        ['÷', '×', '-', '+', '=', 'C'].includes(btn) && styles.opKeyText,
                      ]}
                    >
                      {btn}
                    </Text>
                  </TouchableOpacity>
                )
              )}
            </View>
          </View>
        )}

        {/* SCIENTIFIC CALCULATOR (BTech Level) */}
        {activeTab === 'scientific' && (
          <ScrollView contentContainerStyle={styles.sciContainer}>
            <View style={styles.displayBox}>
              <Text style={styles.displayText}>{sciDisplay}</Text>
            </View>

            <View style={styles.modeToggleRow}>
              <TouchableOpacity
                style={[styles.modeBtn, sciAngleMode === 'DEG' && styles.activeModeBtn]}
                onPress={() => setSciAngleMode('DEG')}
              >
                <Text style={styles.modeBtnText}>DEG</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modeBtn, sciAngleMode === 'RAD' && styles.activeModeBtn]}
                onPress={() => setSciAngleMode('RAD')}
              >
                <Text style={styles.modeBtnText}>RAD</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.sciKeypad}>
              {['sin', 'cos', 'tan', 'log', 'ln', '√', 'π', 'e', '(', ')', '^', 'C', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', '0', '.', '=', '+'].map(
                (btn, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.sciKey}
                    onPress={() => {
                      if (['sin', 'cos', 'tan', 'log', 'ln', '√'].includes(btn)) {
                        handleSciFunction(btn);
                      } else {
                        handleSciPress(btn);
                      }
                    }}
                  >
                    <Text style={styles.sciKeyText}>{btn}</Text>
                  </TouchableOpacity>
                )
              )}
            </View>
          </ScrollView>
        )}

        {/* INTEREST CALCULATOR */}
        {activeTab === 'interest' && (
          <ScrollView contentContainerStyle={styles.formContainer}>
            <Text style={styles.sectionHeader}>Interest & SIP Calculator</Text>

            <View style={styles.typeSelector}>
              {['simple', 'compound', 'sip'].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[styles.typeBtn, intType === type && styles.activeTypeBtn]}
                  onPress={() => setIntType(type)}
                >
                  <Text style={[styles.typeBtnText, intType === type && styles.activeTypeBtnText]}>
                    {type.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>{intType === 'sip' ? 'Monthly Investment (₹)' : 'Principal Amount (₹)'}</Text>
            <TextInput
              style={styles.inputField}
              keyboardType="numeric"
              value={intPrincipal}
              onChangeText={setIntPrincipal}
            />

            <Text style={styles.inputLabel}>Annual Interest Rate (%)</Text>
            <TextInput
              style={styles.inputField}
              keyboardType="numeric"
              value={intRate}
              onChangeText={setIntRate}
            />

            <Text style={styles.inputLabel}>{intType === 'sip' ? 'Time Period (Years)' : 'Time Period (Years)'}</Text>
            <TextInput
              style={styles.inputField}
              keyboardType="numeric"
              value={intTime}
              onChangeText={setIntTime}
            />

            <TouchableOpacity style={styles.calcButton} onPress={calculateInterest}>
              <Text style={styles.calcButtonText}>Calculate Returns</Text>
            </TouchableOpacity>

            {intResult && (
              <View style={styles.resultCard}>
                <Text style={styles.resultTitle}>{intResult.type} Breakdown</Text>
                {intResult.invested ? (
                  <>
                    <Text style={styles.resultText}>Invested Amount: ₹ {intResult.invested}</Text>
                    <Text style={styles.resultText}>Est. Returns: ₹ {intResult.returns}</Text>
                    <Text style={styles.resultHighlight}>Total Value: ₹ {intResult.total}</Text>
                  </>
                ) : (
                  <>
                    <Text style={styles.resultText}>Interest Earned: ₹ {intResult.interest}</Text>
                    <Text style={styles.resultHighlight}>Total Amount: ₹ {intResult.total}</Text>
                  </>
                )}
              </View>
            )}
          </ScrollView>
        )}

        {/* LOAN CALCULATOR */}
        {activeTab === 'loan' && (
          <ScrollView contentContainerStyle={styles.formContainer}>
            <Text style={styles.sectionHeader}>Loan & EMI Calculator</Text>

            <Text style={styles.inputLabel}>Loan Amount (₹)</Text>
            <TextInput
              style={styles.inputField}
              keyboardType="numeric"
              value={loanAmount}
              onChangeText={setLoanAmount}
            />

            <Text style={styles.inputLabel}>Interest Rate (% p.a.)</Text>
            <TextInput
              style={styles.inputField}
              keyboardType="numeric"
              value={loanRate}
              onChangeText={setLoanRate}
            />

            <Text style={styles.inputLabel}>Loan Tenure (Years)</Text>
            <TextInput
              style={styles.inputField}
              keyboardType="numeric"
              value={loanTenure}
              onChangeText={setLoanTenure}
            />

            <TouchableOpacity style={styles.calcButton} onPress={calculateLoan}>
              <Text style={styles.calcButtonText}>Calculate EMI</Text>
            </TouchableOpacity>

            {loanResult && (
              <View style={styles.resultCard}>
                <Text style={styles.resultTitle}>Loan Amortization Summary</Text>
                <Text style={styles.resultHighlight}>Monthly EMI: ₹ {loanResult.emi}</Text>
                <Text style={styles.resultText}>Total Interest Payable: ₹ {loanResult.totalInterest}</Text>
                <Text style={styles.resultText}>Total Payment (Principal + Interest): ₹ {loanResult.totalPayment}</Text>
              </View>
            )}
          </ScrollView>
        )}

        {/* LAND & AREA CALCULATOR */}
        {activeTab === 'land' && (
          <ScrollView contentContainerStyle={styles.formContainer}>
            <Text style={styles.sectionHeader}>Land & Area Converter</Text>

            <Text style={styles.inputLabel}>Enter Value</Text>
            <TextInput
              style={styles.inputField}
              keyboardType="numeric"
              value={landValue}
              onChangeText={setLandValue}
            />

            <Text style={styles.inputLabel}>From Unit</Text>
            <View style={styles.unitRow}>
              {Object.keys(conversionRates).map((unit) => (
                <TouchableOpacity
                  key={unit}
                  style={[styles.unitChip, landFromUnit === unit && styles.activeUnitChip]}
                  onPress={() => setLandFromUnit(unit)}
                >
                  <Text style={[styles.unitText, landFromUnit === unit && styles.activeUnitText]}>{unit}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>To Target Unit</Text>
            <View style={styles.unitRow}>
              {Object.keys(conversionRates).map((unit) => (
                <TouchableOpacity
                  key={unit}
                  style={[styles.unitChip, landToUnit === unit && styles.activeUnitChip]}
                  onPress={() => setLandToUnit(unit)}
                >
                  <Text style={[styles.unitText, landToUnit === unit && styles.activeUnitText]}>{unit}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.calcButton} onPress={calculateLand}>
              <Text style={styles.calcButtonText}>Convert Land Area</Text>
            </TouchableOpacity>

            {landResult && (
              <View style={styles.resultCard}>
                <Text style={styles.resultTitle}>Conversion Result</Text>
                <Text style={styles.resultHighlight}>
                  {landValue} {landFromUnit} = {landResult.converted} {landToUnit}
                </Text>
                <View style={styles.divider} />
                <Text style={styles.resultText}>Square Feet: {landResult.sqft} sq.ft</Text>
                <Text style={styles.resultText}>Square Meters: {landResult.sqm} sq.m</Text>
                <Text style={styles.resultText}>Acres: {landResult.acres} acres</Text>
                <Text style={styles.resultText}>Hectares: {landResult.hectares} hectares</Text>
              </View>
            )}
          </ScrollView>
        )}

        {/* STUDENT MATH FORMULAS (Class 1-10) */}
        {activeTab === 'formulas' && (
          <ScrollView contentContainerStyle={styles.formContainer}>
            <Text style={styles.sectionHeader}>Class 1 to 10 Math Formulas & Solver</Text>

            {mathFormulas.map((item) => (
              <View key={item.id} style={styles.formulaCard}>
                <View style={styles.formulaHeaderRow}>
                  <Text style={styles.formulaTitle}>{item.title}</Text>
                  <Text style={styles.formulaClassBadge}>{item.class}</Text>
                </View>
                <Text style={styles.formulaFormulaText}>{item.formula}</Text>

                {item.inputs.map((inpName, i) => (
                  <TextInput
                    key={i}
                    style={styles.inputFieldSmall}
                    placeholder={inpName}
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric"
                    onChangeText={(val) => {
                      const currentVals = formulaInputs[item.id] || {};
                      currentVals[i] = val;
                      setFormulaInputs({ ...formulaInputs, [item.id]: currentVals });
                    }}
                  />
                ))}

                <TouchableOpacity
                  style={styles.calcButtonSmall}
                  onPress={() => calculateFormula(item.id)}
                >
                  <Text style={styles.calcButtonTextSmall}>Calculate</Text>
                </TouchableOpacity>
              </View>
            ))}

            {formulaResult !== null && (
              <View style={styles.resultCard}>
                <Text style={styles.resultTitle}>Formula Calculation Result</Text>
                <Text style={styles.resultHighlight}>{formulaResult}</Text>
              </View>
            )}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1e293b',
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#334155',
    borderRadius: 10,
    padding: 14,
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 12,
  },
  primaryButton: {
    width: '100%',
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    marginTop: 14,
  },
  secondaryButtonText: {
    color: '#60a5fa',
    fontSize: 14,
  },
  skipButton: {
    marginTop: 10,
    padding: 8,
  },
  skipButtonText: {
    color: '#94a3b8',
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 2,
  },
  profileBtn: {
    backgroundColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  profileBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  navBar: {
    backgroundColor: '#1e293b',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  navTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#334155',
  },
  activeNavTab: {
    backgroundColor: '#3b82f6',
  },
  navTabText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
  },
  activeNavTabText: {
    color: '#ffffff',
  },
  body: {
    flex: 1,
  },
  homeContainer: {
    padding: 20,
  },
  welcomeBanner: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  homeDesc: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
  },
  cardIcon: {
    fontSize: 28,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 12,
    color: '#94a3b8',
  },
  calcContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 16,
  },
  displayBox: {
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 14,
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  equationText: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 6,
  },
  displayText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  key: {
    width: '23%',
    aspectRatio: 1,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    marginBottom: 10,
  },
  keyText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  opKey: {
    backgroundColor: '#334155',
  },
  opKeyText: {
    color: '#60a5fa',
  },
  clearKey: {
    backgroundColor: '#7f1d1d',
  },
  equalsKey: {
    backgroundColor: '#3b82f6',
  },
  sciContainer: {
    padding: 16,
  },
  modeToggleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 14,
  },
  modeBtn: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#1e293b',
    borderRadius: 8,
    marginHorizontal: 6,
  },
  activeModeBtn: {
    backgroundColor: '#8b5cf6',
  },
  modeBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  sciKeypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  sciKey: {
    width: '23%',
    paddingVertical: 14,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 10,
  },
  sciKeyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#c084fc',
  },
  formContainer: {
    padding: 20,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  typeSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: 4,
  },
  activeTypeBtn: {
    backgroundColor: '#3b82f6',
  },
  typeBtnText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  activeTypeBtnText: {
    color: '#ffffff',
  },
  inputLabel: {
    color: '#cbd5e1',
    fontSize: 14,
    marginBottom: 6,
    marginTop: 10,
  },
  inputField: {
    backgroundColor: '#1e293b',
    borderRadius: 10,
    padding: 14,
    color: '#ffffff',
    fontSize: 16,
  },
  calcButton: {
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  calcButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#cbd5e1',
    marginBottom: 10,
  },
  resultHighlight: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#38bdf8',
    marginBottom: 6,
  },
  resultText: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 10,
  },
  unitRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  unitChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#1e293b',
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  activeUnitChip: {
    backgroundColor: '#ec4899',
  },
  unitText: {
    color: '#94a3b8',
    fontSize: 12,
  },
  activeUnitText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  formulaCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  formulaHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  formulaTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  formulaClassBadge: {
    backgroundColor: '#334155',
    color: '#38bdf8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 11,
    fontWeight: 'bold',
  },
  formulaFormulaText: {
    fontSize: 14,
    color: '#a78bfa',
    marginBottom: 10,
  },
  inputFieldSmall: {
    backgroundColor: '#334155',
    borderRadius: 8,
    padding: 10,
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 8,
  },
  calcButtonSmall: {
    backgroundColor: '#06b6d4',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  calcButtonTextSmall: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
