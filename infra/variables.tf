variable "vpc_id" {
  description = "The network Redis runs in."
  type        = string
}

variable "subnet_group_name" {
  description = "The private subnets Redis runs in."
  type        = string
}

variable "server_security_group_id" {
  description = "The server's security group. Only the server can reach Redis."
  type        = string
}
