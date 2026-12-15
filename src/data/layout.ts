/**
 * 메인 서비스 그리드의 배치. 배열 순서가 곧 화면 순서다(모바일에서는 위에서 아래로 한 줄씩).
 *
 * - 섹션 배열이다. 섹션마다 제목(title, 선택)과 행(rows)을 둔다. 제목이 없으면 제목 없이 그리드만 보인다.
 * - 한 행은 3칸. 각 칸은 { slug, span }이고 span은 1·2·3.
 * - 지원 패턴: [3], [1, 2], [2, 1], [1, 1, 1]. 합이 3보다 작은 행은 왼쪽부터 채우고 남는 칸은 비운다.
 * - 행의 span 합이 3을 넘거나 services.ts에 없는 slug를 쓰면 빌드가 실패한다(src/lib/grid.ts).
 */
export type LayoutCell = { slug: string; span: 1 | 2 | 3 };
export type LayoutRow = LayoutCell[];
export type LayoutSection = { title?: string; rows: LayoutRow[] };

export const layout: LayoutSection[] = [
  {
    rows: [
      [
        { slug: 'tell-you-later', span: 2 },
        { slug: 'fomobot', span: 1 },
      ],
      [
        { slug: 'recall-check', span: 1 },
        { slug: 'terrarium', span: 2 },
      ],
      [
        { slug: 'salary-check', span: 1 },
        { slug: 'quiz', span: 1 },
        { slug: 'home-tender', span: 1 },
      ],
    ],
  },
  {
    title: '작업 중',
    rows: [
      [
        { slug: 'sulgyeol', span: 1 },
        { slug: 'babbot', span: 1 },
        { slug: 'origins', span: 1 },
      ],
    ],
  },
  {
    title: '운영 종료',
    rows: [
      [
        { slug: 'two-degrees', span: 1 },
        { slug: 'korean-trip-planner', span: 1 },
      ],
    ],
  },
];
