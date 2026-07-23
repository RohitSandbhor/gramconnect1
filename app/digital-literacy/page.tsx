'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Smartphone,
  Shield,
  CreditCard,
  User,
  FileText,
  AlertTriangle,
  CheckCircle,
  Fingerprint,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function DigitalLiteracyPage() {
  const { t } = useLanguage();
  const d = t.digitalLiteracy;

  const safetyTips = [d.tip1, d.tip2, d.tip3, d.tip4, d.tip5, d.tip6, d.tip7];

  const topics = [
    {
      id: 'upi',
      title: d.t1Title,
      description: d.t1Desc,
      icon: Smartphone,
      color: 'bg-blue-500',
      lessons: [
        { title: d.l1_1, content: 'UPI (Unified Payments Interface) is a real-time payment system that lets you send and receive money instantly using your mobile phone. It works 24/7 and connects all bank accounts to a single app. You can use apps like Google Pay, PhonePe, Paytm, or BHIM UPI.' },
        { title: d.l1_2, content: '1. Download a UPI app (Google Pay, PhonePe, Paytm)\n2. Verify your mobile number (linked to bank account)\n3. Select your bank from the list\n4. App will fetch your account details automatically\n5. Create a 4-6 digit UPI PIN\n6. Your account is ready to use!' },
        { title: d.l1_3, content: "To send money:\n1. Open your UPI app\n2. Tap \"Send Money\" or \"Pay\"\n3. Enter the receiver's UPI ID (name@bank) or scan their QR code\n4. Enter amount\n5. Add a note (optional)\n6. Enter your UPI PIN\n7. Money sent instantly!\n\nTip: Always verify the name after entering UPI ID before confirming." },
        { title: d.l1_4, content: "To receive money:\n1. Share your UPI ID (found in app profile)\n2. Or show your QR code (tap on profile picture)\n3. The sender will pay you using these details\n\nTip: You can also request money by creating a payment request in your app." },
        { title: d.l1_5, content: '- Never share your UPI PIN with anyone\n- Bank officials never ask for OTP or PIN\n- Verify beneficiary name before sending\n- Screenshot confirmation is not proof of payment - check your bank balance\n- Never click on links from unknown sources asking for payment' },
      ],
    },
    {
      id: 'fraud-protection',
      title: d.t2Title,
      description: d.t2Desc,
      icon: Shield,
      color: 'bg-red-500',
      lessons: [
        { title: d.l2_1, content: '1. Phishing Calls: Fraudsters call posing as bank officials, ask for OTP/PIN\n2. Fake Links: Messages with links that steal your information\n3. QR Code Scam: Scanning QR codes that deduct your money\n4. Lottery Scam: Fake messages about winning lottery\n5. Job Fraud: Fake job offers asking for registration fee\n6. Friend in Need: Scammers posing as relatives asking for money' },
        { title: d.l2_2, content: "Warning signs:\n- Caller asks for OTP, PIN, or password\n- Says your account will be closed if you don't act now\n- Asks you to download any app for \"verification\"\n- Promises prizes or lottery winnings\n- Creates urgency - \"do it now or lose money\"\n\nRemember: Bank or government officials NEVER call asking for PIN/OTP!" },
        { title: d.l2_3, content: "Important: QR Codes are for RECEIVING money, not GIVING!\n\nNever scan a QR code if someone says:\n- \"Scan this to receive money\"\n- \"This code will verify your account\"\n- \"You'll get payment after scanning\"\n\nScanning a QR code means YOU are paying THEM, not the other way around!" },
        { title: d.l2_4, content: "If you've been scammed:\n1. Immediately call your bank's helpline\n2. Ask them to freeze your account temporarily\n3. Call 1930 (National Cyber Crime Helpline)\n4. File a complaint at cybercrime.gov.in\n5. Keep all call logs, messages, transaction details as evidence\n6. Lodge an FIR at local police station" },
        { title: d.l2_5, content: 'National Cyber Crime Helpline: 1930\nWebsite: cybercrime.gov.in\n\nThese services are available 24x7. Report any cyber crime immediately - faster reporting increases chances of recovering your money.' },
      ],
    },
    {
      id: 'digilocker',
      title: d.t3Title,
      description: d.t3Desc,
      icon: FileText,
      color: 'bg-orange-500',
      lessons: [
        { title: d.l3_1, content: "DigiLocker is a government app that lets you store your important documents digitally. Documents in DigiLocker are legally valid (under IT Act 2000) and you don't need to carry physical copies. Over 6 crore+ citizens use DigiLocker." },
        { title: d.l3_2, content: '1. Download DigiLocker app or visit digilocker.gov.in\n2. Sign up using Aadhaar number and mobile\n3. Verify mobile number with OTP\n4. Set username and password\n5. Your account is ready!\n\nTip: Use the same mobile number as your Aadhaar for automatic linking.' },
        { title: d.l3_3, content: '- Aadhaar Card (auto-linked)\n- PAN Card\n- Driving License\n- Vehicle Registration (RC)\n- Birth Certificate\n- Income Certificates\n- Caste Certificate\n- Educational Certificates\n- Property Documents\n- Insurance Policies\n\nOver 500+ document types are available!' },
        { title: d.l3_4, content: '1. Open DigiLocker app\n2. Go to "Browse Documents"\n3. Select issuing authority (e.g., State Government)\n4. Choose document type\n5. Enter required details\n6. Document gets fetched directly from government database\n7. Download or share as needed\n\nFetched documents are authentic and verified!' },
        { title: d.l3_5, content: 'To share documents:\n1. Open the document in DigiLocker\n2. Click "Share" button\n3. Choose method: QR Code, Link, or Email\n4. The receiver can verify document authenticy\n\nBenefits:\n- No need for physical attestation\n- Documents have unique verification code\n- Government offices accept DigiLocker documents' },
      ],
    },
    {
      id: 'aadhaar',
      title: d.t4Title,
      description: d.t4Desc,
      icon: User,
      color: 'bg-green-500',
      lessons: [
        { title: d.l4_1, content: "If you've lost your Aadhaar card:\n1. Visit eaadhaar.uidai.gov.in\n2. Enter Aadhaar Number or Enrollment ID\n3. Enter the security code shown\n4. Click \"Send OTP\" - OTP comes to registered mobile\n5. Enter OTP and download e-Aadhaar\n\nThe downloaded e-Aadhaar is equally valid as physical card." },
        { title: d.l4_2, content: 'You can update:\n- Name (twice in lifetime)\n- Date of Birth (once in lifetime)\n- Gender (once in lifetime)\n- Address (unlimited times online)\n- Mobile Number and Email (at center)\n\nFor online update:\n1. Visit ssup.uidai.gov.in\n2. Login with Aadhaar and OTP\n3. Update address details\n4. Upload supporting document\n5. Preview and submit\n\nFor other updates, visit nearest Aadhaar Seva Kendra.' },
        { title: d.l4_3, content: 'Linking Aadhaar with PAN is mandatory.\n\nHow to link:\n1. Visit eportal.incometax.gov.in\n2. Login with PAN\n3. Go to "Link Aadhaar" section\n4. Enter Aadhaar number\n5. Verify with OTP\n6. Linking done!\n\nLast date to link: Please check current deadline. Pan not linked with Aadhaar becomes inoperative.' },
        { title: d.l4_4, content: 'To check if your Aadhaar is active:\n1. Visit resident.uidai.gov.in/check-aadhaar\n2. Enter Aadhaar number and security code\n3. Enter OTP received on registered mobile\n4. See your Aadhaar status\n\nIf Aadhaar is deactivated, visit enrollment center for reactivation.' },
        { title: d.l4_5, content: 'UIDAI Helpline: 1947\nEmail: help@uidai.gov.in\n\nFor complaints:\n1. Visit resident.uidai.gov.in/file-complaint\n2. Fill the complaint form\n3. Track status online\n\nToll-free number works from anywhere in India.' },
      ],
    },
    {
      id: 'pan',
      title: d.t5Title,
      description: d.t5Desc,
      icon: Fingerprint,
      color: 'bg-purple-500',
      lessons: [
        { title: d.l5_1, content: "PAN (Permanent Account Number) is a 10-character unique alphanumeric identity issued by Income Tax Department. It's mandatory for:\n- Filing income tax returns\n- Bank account opening\n- Transactions above Rs. 50,000\n- Property purchase\n- Large deposits\n\nFormat: 5 letters + 4 numbers + 1 letter (e.g., ABCDE1234F)" },
        { title: d.l5_2, content: 'Online Application:\n1. Visit onlineservices.nsdl.com\n2. Select "Apply for PAN" - Form 49A\n3. Fill personal details\n4. Upload documents (proof of identity, address, DOB)\n5. Pay fees (Rs. 93 for Indian address, Rs. 864 for foreign)\n6. Submit and receive acknowledgment number\n\nTrack status at: tin-nsdl.com\nPAN card arrives in 15-20 days.' },
        { title: d.l5_3, content: 'Instant PAN via Aadhaar e-KYC:\n1. Visit instantpan.incometax.gov.in\n2. Enter Aadhaar number\n3. Get OTP on Aadhaar-linked mobile\n4. Download e-PAN instantly (PDF format)\n\nThis is FREE and instant!\nRequirements:\n- Aadhaar must have updated details\n- Name and DOB should match Aadhaar' },
        { title: d.l5_4, content: "To update name, address, etc.:\n1. Visit onlineservices.nsdl.com\n2. Select \"Changes/Correction in PAN\"\n3. Fill form with corrected details\n4. Upload supporting documents\n5. Pay processing fee\n6. Submit and track\n\nCommon updates include: name correction, address change, father's name correction." },
        { title: d.l5_5, content: "To verify someone's PAN:\n1. Visit incometax.gov.in\n2. Go to \"Verify PAN\" section\n3. Enter PAN and name\n4. Get instant verification result\n\nThis helps confirm if a PAN is valid before accepting payments or entering contracts." },
      ],
    },
    {
      id: 'online-payments',
      title: d.t6Title,
      description: d.t6Desc,
      icon: CreditCard,
      color: 'bg-teal-500',
      lessons: [
        { title: d.l6_1, content: 'Check these before paying online:\n\n1. Website is genuine\n   - Check URL carefully (look for spelling mistakes)\n   - Look for "https://" and lock icon\n   - Official sites end with .gov.in for government\n\n2. Avoid public Wi-Fi\n   - Never do transactions on public networks\n   - Use mobile data if possible\n\n3. Use secure devices\n   - Updated antivirus\n   - Don\'t save card details on shared devices' },
        { title: d.l6_2, content: 'When paying online:\n\n1. Never share CVV, OTP, or PIN\n2. Use virtual keyboard for entering card details\n3. Check amount before confirming\n4. Save transaction ID/confirmation\n5. Check bank SMS for amount debited\n\nCard safety tips:\n- Enable transaction alerts\n- Set daily transaction limits\n- Use UPI instead of card when possible\n- Link mobile number for OTP' },
        { title: d.l6_3, content: 'A website is secure if:\n\n1. URL starts with "https://" (not just http)\n2. There\'s a lock icon in address bar\n3. No browser warning messages\n4. Domain name matches the official name\n\nWarning signs:\n- Strange URL (extra letters, numbers)\n- "Your account will be blocked" messages\n- Popup asking to download anything\n- Asking for OTP before showing payment page' },
        { title: d.l6_4, content: 'Golden rules for safe transactions:\n\n1. Always initiate payments yourself\n   - Never click links in emails/SMS to pay\n   - Go to website directly by typing URL\n\n2. Verify before paying\n   - Check recipient details\n   - Confirm amount twice\n\n3. Use official apps\n   - Download only from Play Store/App Store\n   - Check app publisher is genuine\n\n4. Keep records\n   - Save transaction IDs\n   - Take screenshots of confirmations' },
        { title: d.l6_5, content: 'If payment fails but money deducted:\n\n1. Wait 24-48 hours\n   - Most failed transactions auto-refund\n   - Check bank account for refund\n\n2. If no refund received:\n   - Contact merchant with transaction ID\n   - Call bank helpline\n   - Raise dispute in net banking\n\n3. Keep evidence:\n   - Transaction SMS/Email\n   - Screenshot of transaction\n   - Payment gateway reference number\n\nBank complaint helplines are available 24x7.' },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{d.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          {d.desc}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 mb-12">
        {safetyTips.map((tip, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-900"
          >
            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
            <span className="text-sm">{tip}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
        {topics.map((topic) => (
          <Card key={topic.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className={`rounded-lg p-2 ${topic.color} text-white`}>
                  <topic.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{topic.title}</CardTitle>
              </div>
              <CardDescription>{topic.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="text-sm text-muted-foreground mb-4">
                {topic.lessons.length} {d.lessons}
              </div>
              <div className="space-y-1">
                {topic.lessons.slice(0, 3).map((lesson, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                    {lesson.title}
                  </div>
                ))}
                {topic.lessons.length > 3 && (
                  <div className="text-sm text-muted-foreground">
                    +{topic.lessons.length - 3} {d.moreLessons}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="text-xl sm:text-2xl font-bold mb-6">{d.detailedGuides}</h2>
      <Accordion type="single" collapsible className="w-full space-y-4">
        {topics.map((topic) => (
          <AccordionItem key={topic.id} value={topic.id} className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`rounded-lg p-2 ${topic.color} text-white shrink-0`}>
                  <topic.icon className="h-5 w-5" />
                </div>
                <div className="text-left min-w-0">
                  <div className="font-semibold truncate">{topic.title}</div>
                  <div className="text-sm text-muted-foreground truncate">{topic.description}</div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-4">
                {topic.lessons.map((lesson, idx) => (
                  <div key={idx} className="border-l-2 border-primary pl-4">
                    <h4 className="font-semibold mb-2">{idx + 1}. {lesson.title}</h4>
                    <div className="text-sm text-muted-foreground whitespace-pre-line">
                      {lesson.content}
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Card className="mt-8 sm:mt-12 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900">
        <CardContent className="py-6">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="rounded-full bg-red-100 dark:bg-red-900 p-4 shrink-0">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div className="text-center md:text-left flex-1">
              <h3 className="font-bold text-lg text-red-700 dark:text-red-400">{d.reportCyber}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {d.reportCyberDesc}{' '}
                <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="underline text-primary break-all">
                  cybercrime.gov.in
                </a>
              </p>
            </div>
            <Button variant="destructive" className="shrink-0 w-full md:w-auto" asChild>
              <a href="tel:1930">
                <Phone className="mr-2 h-4 w-4" />
                {d.call1930}
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
