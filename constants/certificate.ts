// constants/certificates.ts
const BASE = process.env.EXPO_PUBLIC_CERT_BASE_URL || '';

export type CertificateItem = {
    title: string;
    description: string;
    endpoint: string; // path after base
};

export type CertificateCategory = {
    name: string;
    items: CertificateItem[];
};

export const ISO_CERTS: CertificateCategory = {
    name: 'ISO Certifications',
    items: [
        {
            title: 'ISO 9001:2015',
            description: 'Quality Management System Certification',
            endpoint: '/HEAT%20CRAFT%20INDUSTRIES%209001%20final.png',
        },
        {
            title: 'ISO 45001',
            description: 'Occupational Health and Safety Management',
            endpoint: '/HEAT%20CRAFT%20INDUSTRIES%2045001%20final.png',
        },
        {
            title: 'ISO 14001',
            description: 'Environmental Management System',
            endpoint: '/heatCraftIndustries14001Final.png',
        },
    ],
};

export const GOVT_CERTS: CertificateCategory = {
    name: 'Government Certifications',
    items: [
        {
            title: 'GST Registration 1',
            description: 'Goods and Services Tax Registration',
            endpoint: '/gst/GST%20REGISTRATION%20CERTIFICATE_1.png',
        },
        {
            title: 'GST Registration 2',
            description: 'Goods and Services Tax Registration',
            endpoint: '/gst/GST%20REGISTRATION%20CERTIFICATE_2.png',
        },
        {
            title: 'GST Registration 3',
            description: 'Goods and Services Tax Registration',
            endpoint: '/gst/GST%20REGISTRATION%20CERTIFICATE_3.png',
        },
        {
            title: 'Udyam Registration 1',
            description: 'MSME Registration Certificate 1',
            endpoint: '/udyam/MSME%20Udyam%20Registration%20Certificate%20LATEST_1.png',
        },
        {
            title: 'Udyam Registration 2',
            description: 'MSME Registration Certificate',
            endpoint: '/udyam/MSME%20Udyam%20Registration%20Certificate%20LATEST_2.png',
        },
        {
            title: 'BIS Certification',
            description: 'Bureau of Indian Standards',
            endpoint: '/bis/bis%20certificate_1.png',
        },
        {
            title: 'Factory License',
            description: 'Official Factory Operation License',
            endpoint: '/FACTORY%20LICENSE.png',
        },
        {
            title: 'Fire NOC',
            description: 'No Objection Certificate for Fire Safety',
            endpoint: '/FIRE%20NOC.png',
        },
        {
            title: 'Trademark Registration',
            description: 'Registered Trademark Certificate',
            endpoint: '/TRADE%20MARK%20CERTIFICATE-1.png',
        },
    ],
};

export const EU_CERTS: CertificateCategory = {
    name: 'European Standards',
    items: [
        {
            title: 'CE Mark Certification',
            description: 'European Conformity Certification',
            endpoint: '/HEAT%20CRAFT%20INDUSTRIES%20CE%20MARK%20504.png',
        },
        {
            title: 'REACH Certification',
            description:
                'Registration, Evaluation, Authorization and Restriction of Chemicals',
            endpoint: '/2025030412%20-%20heat%20craft%20industries%20-%20reach.png',
        },
        {
            title: 'RoHS Certification',
            description: 'Restriction of Hazardous Substances Directive',
            endpoint: '/HEAT%20CRAFT%20INDUSTRIES%20ROHS%20503.png',
        },
        {
            title: 'EN 13134:2000',
            description: 'European Standard for Refrigeration Systems',
            endpoint:
                '/UQ%20-%202025030413%20-%20HEAT%20CRAFT%20INDUSTRIES%20-%20%20EN%2013134-2000%20UKCERT.png',
        },
        {
            title: 'ISO 13585:2021',
            description: 'Refrigeration Systems and Heat Pumps',
            endpoint:
                '/2025030414%20-%20heat%20craft%20industries%20-%20iso%2013585-2021.png',
        },
    ],
};

// Helper to build full URL
export const buildCertUrl = (endpoint: string) => `${BASE}${endpoint}`;