// src/data/technologies.ts

// ✅ Import SVG files (Astro handles these as components)
import ColabLogo from "@/assets/logos/colab.svg";
import VSCodeLogo from "@/assets/logos/vscode.svg";
import PyCharmLogo from "@/assets/logos/pycharm.svg";
import CursorLogo from "@/assets/logos/cursor.svg";
import GitHubCopilotLogo from "@/assets/logos/github-copilot.svg";
import OpenAILogo from "@/assets/logos/openai.svg";
import ClaudeLogo from "@/assets/logos/claude.svg";
import AWSLogo from "@/assets/logos/aws.svg";
import AzureLogo from "@/assets/logos/azure.svg";
import GCPLogo from "@/assets/logos/gcp.svg";
import PyTorchLogo from "@/assets/logos/pytorch.svg";
import TensorFlowLogo from "@/assets/logos/tensorflow.svg";
import ScikitLearnLogo from "@/assets/logos/scikit-learn.svg";
import HFLogo from "@/assets/logos/huggingface.svg";
import LangChainLogo from "@/assets/logos/langchain.svg";
import MLflowLogo from "@/assets/logos/mlflow.svg";
import KubeflowLogo from "@/assets/logos/kubeflow.svg";
import WandBLogo from "@/assets/logos/wandb.svg";
import SnowflakeLogo from "@/assets/logos/snowflake.svg";
import PostgreSQLLogo from "@/assets/logos/postgresql.svg";
import MySQLLogo from "@/assets/logos/mysql.svg";
import MariaDBLogo from "@/assets/logos/mariadb.svg";
import MongoDBLogo from "@/assets/logos/mongodb.svg";
import DynamoDBLogo from "@/assets/logos/dynamodb.svg";
import SQLLogo from "@/assets/logos/sql.svg";
import PythonLogo from "@/assets/logos/python.svg";
import RLogo from "@/assets/logos/r.svg";
import JSLogo from "@/assets/logos/javascript.svg";
import JavaLogo from "@/assets/logos/java.svg";
import PHPLogo from "@/assets/logos/php.svg";
import RubyLogo from "@/assets/logos/ruby.svg";
import AirflowLogo from "@/assets/logos/airflow.svg";
import SparkLogo from "@/assets/logos/spark.svg";
import HadoopLogo from "@/assets/logos/hadoop.svg";
import KafkaLogo from "@/assets/logos/kafka.svg";
import DatabricksLogo from "@/assets/logos/databricks.svg";
import TableauLogo from "@/assets/logos/tableau.svg";
import PowerBILogo from "@/assets/logos/powerbi.svg";
import QlikLogo from "@/assets/logos/qlik.svg";
import ReactLogo from "@/assets/logos/react.svg";
import AngularLogo from "@/assets/logos/angular.svg";
import VueLogo from "@/assets/logos/vue.svg";
import NextLogo from "@/assets/logos/nextjs.svg";
import NodeLogo from "@/assets/logos/nodejs.svg";
import DjangoLogo from "@/assets/logos/django.svg";
import FlaskLogo from "@/assets/logos/flask.svg";
import RailsLogo from "@/assets/logos/rails.svg";
import SpringBootLogo from "@/assets/logos/spring.svg";
import DotNetLogo from "@/assets/logos/dotnet.svg";
import LaravelLogo from "@/assets/logos/laravel.svg";
import SeleniumLogo from "@/assets/logos/selenium.svg";
import PostmanLogo from "@/assets/logos/postman.svg";
import CypressLogo from "@/assets/logos/cypress.svg";
import JestLogo from "@/assets/logos/jest.svg";
import DockerLogo from "@/assets/logos/docker.svg";
import KubernetesLogo from "@/assets/logos/kubernetes.svg";
import TerraformLogo from "@/assets/logos/terraform.svg";
import AnsibleLogo from "@/assets/logos/ansible.svg";
import JenkinsLogo from "@/assets/logos/jenkins.svg";
import GitHubActionsLogo from "@/assets/logos/github-actions.svg";
import GitLabLogo from "@/assets/logos/gitlab.svg";
import ArgoCDLogo from "@/assets/logos/argocd.svg";
import PrometheusLogo from "@/assets/logos/prometheus.svg";
import GrafanaLogo from "@/assets/logos/grafana.svg";
import DatadogLogo from "@/assets/logos/datadog.svg";
import SplunkLogo from "@/assets/logos/splunk.svg";
import ElkLogo from "@/assets/logos/elk.svg";

// ✅ Types for Astro
export interface TechnologyItem {
  name: string;
  Logo?: any; // Astro component type
}

export interface TechnologySection {
  category: string;
  color: string;
  items: TechnologyItem[];
}

// ✅ Data
export const technologies: TechnologySection[] = [
  {
    category: "Tools & IDEs",
    color: "blue",
    items: [
      { name: "Google Colab", Logo: ColabLogo },
      { name: "Visual Studio Code", Logo: VSCodeLogo },
      { name: "PyCharm Pro", Logo: PyCharmLogo },
      { name: "Cursor", Logo: CursorLogo },
      { name: "Lovables" }, // No logo
      { name: "GitHub Copilot", Logo: GitHubCopilotLogo },
      { name: "ChatGPT-5", Logo: OpenAILogo },
      { name: "Claude 3.5+", Logo: ClaudeLogo },
      { name: "OpenAI APIs", Logo: OpenAILogo },
    ],
  },
  {
    category: "Platforms",
    color: "green",
    items: [
      { name: "AWS Bedrock", Logo: AWSLogo },
      { name: "AWS Sagemaker", Logo: AWSLogo },
      { name: "Azure AI Services", Logo: AzureLogo },
      { name: "Azure Simplechat", Logo: AzureLogo },
      { name: "GCP Vertex AI", Logo: GCPLogo },
    ],
  },
  {
    category: "Frameworks & Libraries",
    color: "purple",
    items: [
      { name: "PyTorch", Logo: PyTorchLogo },
      { name: "TensorFlow", Logo: TensorFlowLogo },
      { name: "Scikit-learn", Logo: ScikitLearnLogo },
      { name: "HuggingFace", Logo: HFLogo },
      { name: "LangChain", Logo: LangChainLogo },
    ],
  },
  {
    category: "MLOps",
    color: "orange",
    items: [
      { name: "MLflow", Logo: MLflowLogo },
      { name: "Kubeflow", Logo: KubeflowLogo },
      { name: "Weights & Biases", Logo: WandBLogo },
    ],
  },
  {
    category: "Cloud Infrastructure",
    color: "blue",
    items: [
      { name: "Amazon Web Services (AWS)", Logo: AWSLogo },
      { name: "Google Cloud Platform (GCP)", Logo: GCPLogo },
      { name: "Microsoft Azure", Logo: AzureLogo },
    ],
  },
  // Add more categories as needed...
];