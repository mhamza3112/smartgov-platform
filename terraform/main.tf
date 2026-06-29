terraform {
  required_version = ">= 1.5.0"
}

provider "aws" {
  region = var.region
}

resource "aws_instance" "app" {
  ami           = var.ami
  instance_type = var.instance_type
  tags = {
    Name = "smartgov-app"
  }
}
