import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export type PrivacyPage = {
  title: string;
  lastUpdate: string;
  heroLabel: string;
  infoBoxTitle: string;
  infoBoxText: string;
  sections: {
    number: number;
    title: string;
    type: 'paragraph' | 'list' | 'bullets' | 'contact';
    content?: string;
    items?: string[] | { strong: string; text: string }[];
  }[];
  contactEmail: string;
  footerNote: string;
  termsLink: string;
  termsLinkText: string;
};

@Injectable({ providedIn: 'root' })
export class PagesService {
  constructor(private http: HttpClient) {}

  getPrivacy(): Observable<PrivacyPage> {

    return of({
      title: 'سياسة الخصوصية',
      lastUpdate: new Date().toISOString(),
      heroLabel: 'حماية خصوصيتك أولويتنا',
      infoBoxTitle: 'حماية خصوصيتك',
      infoBoxText: 'نحن ملتزمون بحماية بيانات المستخدمين وخصوصيتهم.',
      sections: [
        {
          number: 1,
          title: 'جمع البيانات',
          type: 'paragraph',
          content: 'نجمع البيانات الضرورية لتحسين خدماتنا.',
        },
        {
          number: 2,
          title: 'استخدام البيانات',
          type: 'bullets',
          items: ['تحسين التجربة', 'إرسال التحديثات', 'دعم العملاء'],
        },
      ],
      contactEmail: 'privacy@example.com',
      footerNote: 'آخر تحديث للسياسة:',
      termsLink: '/terms',
      termsLinkText: 'شروط الخدمة',
    });
  }
}
