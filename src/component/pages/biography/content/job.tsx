import { HistoryEntry } from "./base-history";
import { Field } from "./field";
import ProjectStackTable from "./project-stack-table";

import "../style/experience.css";
import { TextLinkProvider } from "./text-link-provider";
import { Constants } from "../../../../utils/Constants";
import { Trans } from "react-i18next";
import { Certificate } from "./certificate/certificate";
import { getTranslatedCertificateNames } from "./certificate/certificates-factory";
import Company = TextLinkProvider.Company;
import City = TextLinkProvider.City;
import Website = TextLinkProvider.Website;

const link = (website: Website) => TextLinkProvider.load([website], true);

const jobContent = (t: (key: string) => string): HistoryEntry[] => [
  {
    id: "bredex",
    titles: [`${ t("full-stack") + Constants.SPACE + t("java-developer") }`],
    placePeriods: [
      {
        place: Company.BREDEX_GMBH,
        cities: [City.BRAUNSCHWEIG],
        timeStart: new Date(2023, 0)
      },
      {
        place: Company.BREDEX_HU,
        cities: [City.BUDAPEST, City.SZEKESFEHERVAR],
        timeStart: new Date(2021, 8),
        timeEnd: new Date(2022, 11)
      }
    ],
    collapse: true,
    description: (
      <>
        <p>{ t("bredex-description") }</p>
        <ProjectStackTable
          projects={ [
            { name: t("pegman"), timeStart: new Date(2021, 8), timeEnd: new Date(2025, 5) },
            { name: t("paso"), timeStart: new Date(2025, 8) }
          ] }
          categories={ [
            {
              title: t("server-backend"),
              common: [
                <>{ link(Website.JAVA) } ({ link(Website.SPRING_BOOT) }; { link(Website.HIBERNATE) }, { link(Website.JPA) })</>,
                t("rest-api"),
                t("database-design")
              ],
              stacks: [
                [
                  <>{ link(Website.SPRING_MODULITH) } ({ t("event-driven-modules") })</>,
                  <>{ link(Website.ORACLE_SQL) } ({ t("complex-migrations") })</>,
                  <>{ t("message-queue") } ({ t("async-data-import") })</>
                ],
                [
                  link(Website.MY_SQL),
                  <>{ t("external-data-imports") } ({ t("ssh-client") }, { t("qasl") } - { link(Website.STARBURST) })</>
                ]
              ]
            },
            {
              title: t("client-frontend"),
              common: [
                <>{ link(Website.JAVA) } ({ link(Website.FX) })</>,
                <>{ link(Website.HTML) }, { link(Website.CSS) }</>
              ],
              stacks: [
                [
                  <>{ link(Website.TYPESCRIPT) } ({ link(Website.ANGULAR) }, { link(Website.AG_GRID) }; { t("server-side-pagination") })</>,
                  link(Website.XML)
                ],
                [
                  <>{ link(Website.THYMELEAF) } ({ t("server-rendered-spa") })</>
                ]
              ]
            },
            {
              title: t("soft-skills"),
              common: [
                t("requirements-analysis"),
                t("quality-assurance"),
                <>{ t("technical-documentation") } ({ link(Website.CONFLUENCE) })</>
              ],
              stacks: [
                [
                  <>{ t("agile-work") } ({ t("scrum-method") })</>,
                  <>{ t("manager-tools") } - { link(Website.JIRA) }</>
                ],
                [
                  t("technical-project-lead"),
                  t("ai-assisted-development")
                ]
              ]
            },
            {
              title: t("deployment-tools"),
              common: [
                t("ci-cd"),
                <>{ link(Website.DOCKER) }, { link(Website.KUBERNETES) }</>,
                <>{ t("remote-artifact-repository") } ({ link(Website.JFROG) })</>
              ],
              stacks: [
                [
                  <>{ t("atlassian-tools") } ({ link(Website.BITBUCKET) }, { link(Website.BAMBOO) })</>,
                  <>{ link(Website.OCP_FULL) } ({ t("controlled-rollouts") })</>
                ],
                [
                  link(Website.GITLAB),
                  link(Website.AZURE),
                  t("container-deployment")
                ]
              ]
            }
          ] }
        />
      </>
    ),
    field: Field.P,
    certificates: getTranslatedCertificateNames(
      Certificate.FRONTEND_DEVELOPMENT_PROFESSIONAL_CERTIFICATE,
      Certificate.AZURE_900_CERTIFICATE,
      Certificate.AZURE_204_CERTIFICATE,
      Certificate.GITLAB_CI_CD_ASSOCIATE_CERTIFICATE
    )
  },
  {
    id: "innostudio",
    titles: [t("mechanical-engineer")],
    placePeriods: [
      {
        place: Company.INNOSTUDIO,
        cities: [City.BUDAPEST],
        timeStart: new Date(2020, 8),
        timeEnd: new Date(2021, 2)
      }
    ],
    description: (
      <>
        <p>{ t("innostudio-description") }</p>
        <ul>
          <p className="sub-title">{ t("my-duties") }</p>
          <li>{ t("innostudio-task-1") }</li>
          <li>{ t("innostudio-task-2") }</li>
          <li>{ t("innostudio-task-3") }</li>
        </ul>
      </>
    ),
    field: Field.E
  },
  {
    id: "mirrotron",
    titles: [t("construction-engineer")],
    placePeriods: [
      {
        place: Company.MIRROTRON,
        cities: [City.BUDAPEST, City.PEKING, City.SYDNEY, City.DUBNA],
        timeStart: new Date(2019, 0),
        timeEnd: new Date(2020, 3)
      }
    ],
    description: (
      <>
        <p>
          { t("mirrotron-description") + Constants.SPACE }
          { TextLinkProvider.load([City.BUDAPEST, City.PEKING, City.SYDNEY, City.DUBNA], true) }
          { Constants.DOT }
        </p>
        <ul>
          <p className="sub-title">{ t("my-duties") }</p>
          { [
            [1, "construction-designer"],
            [2, "device-assembler"],
            [3, "device-installer"],
            [4, "process-developer"]
          ].map((duty, index) => (
            <li key={ `duty-${ index }` }>
              <Trans
                i18nKey={ `mirrotron-task-${ duty[0] }` }
                components={ { tag: <span className="highlighted"/> } }
                values={ { profession: t(`${ duty[1] }`) } }
              />
            </li>
          )) }
        </ul>
      </>
    ),
    field: Field.M
  },
  {
    id: "cg",
    titles: [t("construction-engineer")],
    placePeriods: [
      {
        place: Company.CG_HUNGARY,
        cities: [City.BUDAPEST],
        timeStart: new Date(2018, 0),
        timeEnd: new Date(2018, 8)
      }
    ],
    description: (
      <>
        <p>{ t("cg-description") }</p>
        <ul>
          <p className="sub-title">{ t("responsible") }</p>
          <li>{ t("cg-task-1") }</li>
          <li>{ t("cg-task-2") }</li>
          <li>{ t("cg-task-3") }</li>
        </ul>
      </>
    ),
    field: Field.M
  },
  {
    id: "ganz",
    titles: [t("mechanical-project-engineer"), t("construction-engineer")],
    // MPE: exclamation mark, popup window with 'not officially contracted'
    placePeriods: [
      {
        place: Company.GANZ_EEM,
        cities: [City.BUDAPEST],
        timeStart: new Date(2016, 9),
        timeEnd: new Date(2017, 11)
      }
    ],
    description: (
      <>
        <p>{ t("ganz-eem-description-1") }</p>
        <p>{ t("ganz-eem-description-2") }</p>
        <ul>
          <p className="sub-title">{ t("responsible") }</p>
          <li>{ t("ganz-task-1") }</li>
          <li>{ t("ganz-task-2") }</li>
          <li>{ t("ganz-task-3") }</li>
        </ul>
      </>
    ),
    field: Field.E
  },
  {
    id: "siemens",
    titles: [t("welding-engineer-intern")],
    placePeriods: [
      {
        place: Company.SIEMENS,
        cities: [City.BUDAPEST],
        timeStart: new Date(2015, 1),
        timeEnd: new Date(2015, 11)
      }
    ],
    description: (
      <>
        <p>{ t("trainee-description-1") }</p>
        <p>{ t("trainee-description-2") }</p>
      </>
    ),
    field: Field.E
  }
];

export default jobContent;
