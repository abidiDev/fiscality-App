import { NextRequest, NextResponse } from 'next/server';

interface TaxRate {
  region: string;
  values: { year: number; rate: number }[];
}

interface TaxRateResponse {
  data: TaxRate[];
}

const mockData: TaxRate[] = [
  {
    region: "Île-de-France",
    values: [
      { year: 2020, rate: 25.4 },
      { year: 2021, rate: 25.7 },
      { year: 2022, rate: 26.1 },
      { year: 2023, rate: 26.4 }
    ]
  },
  {
    region: "Bretagne",
    values: [
      { year: 2020, rate: 22.8 },
      { year: 2021, rate: 23.1 },
      { year: 2022, rate: 23.4 },
      { year: 2023, rate: 23.7 }
    ]
  },
  {
    region: "Nouvelle-Aquitaine",
    values: [
      { year: 2020, rate: 23.5 },
      { year: 2021, rate: 23.8 },
      { year: 2022, rate: 24.1 },
      { year: 2023, rate: 24.4 }
    ]
  },
  {
    region: "Occitanie",
    values: [
      { year: 2020, rate: 24.2 },
      { year: 2021, rate: 24.5 },
      { year: 2022, rate: 24.8 },
      { year: 2023, rate: 25.1 }
    ]
  },
  {
    region: "Auvergne-Rhône-Alpes",
    values: [
      { year: 2020, rate: 24.8 },
      { year: 2021, rate: 25.1 },
      { year: 2022, rate: 25.4 },
      { year: 2023, rate: 25.7 }
    ]
  }
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const taxType = searchParams.get('taxType');
  const startYear = parseInt(searchParams.get('startYear') || '');
  const endYear = parseInt(searchParams.get('endYear') || '');

  // Validation
  if (!taxType || !startYear || !endYear) {
    return NextResponse.json(
      { error: 'Missing required parameters' },
      { status: 400 }
    );
  }

  // Filter data based on year range
  const filteredData = mockData.map(region => ({
    region: region.region,
    values: region.values.filter(
      value => value.year >= startYear && value.year <= endYear
    )
  }));

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500)); // 1.5 second delay

  const response: TaxRateResponse = {
    data: filteredData
  };

  return NextResponse.json(response);
} 