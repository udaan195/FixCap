// constants/icons.js

export const serviceIcons = {
  ac: require('../assets/images/ac.png'),
  electrician: require('../assets/images/elc.png'),
  elc: require('../assets/images/elc.png'),
  painter: require('../assets/images/ptr.png'),
  ptr: require('../assets/images/ptr.png'),
  carpenter: require('../assets/images/cptr.png'),
  cptr: require('../assets/images/cptr.png'),
  washingmachine: require('../assets/images/wm.png'),
  wm: require('../assets/images/wm.png'),
  plumber: require('../assets/images/plb.png'),
  plb: require('../assets/images/plb.png'),
  refrigerator: require('../assets/images/ref.png'),
  ref: require('../assets/images/ref.png'),
  geyser: require('../assets/images/gsh.png'),
  gsh: require('../assets/images/gsh.png'),
  cleaning: require('../assets/images/cln.png'),
  cln: require('../assets/images/cln.png'),
  tv: require('../assets/images/tv.png'),
  
  // डिफ़ॉल्ट आइकॉन अगर कोई मैच न हो
  default: require('../assets/images/elc.png'),
};

// आइकॉन ढूंढने का हेल्पर फंक्शन
exports.getServiceIcon = (key) => {
  if (!key) return serviceIcons.default;
  const formattedKey = key.toString().toLowerCase().replace(/\s+/g, '');
  return serviceIcons[formattedKey] || serviceIcons.default;
};
